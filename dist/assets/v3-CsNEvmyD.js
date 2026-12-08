import{a as e,d as t,i as n,l as r,n as i,r as a,t as o}from"./jsx-runtime-DnFORT_7.js";import{t as s}from"./src-CNyK9DRa.js";import{h as c,m as l}from"./StyledBaseIcon-q87OpsiM.js";import{t as u}from"./ThemeProvider-80aQt4-E.js";import{a as d,c as f,i as p,o as m,s as h,t as g}from"./check-circle-fill-DTZl2hL9.js";import{C as _,_ as v,b as y,et as b,g as x,h as S,i as C,t as w,tt as T,u as E,v as D,x as O,y as k}from"./LaunchpadMainContent-Dbx1w1Ye.js";import{t as A}from"./TrialWelcome-wjAB-3af.js";import{o as j}from"./prototypeCatalog-BOLbTsZ_.js";import{t as M}from"./PrototypeToolsGate-D1NxwRvH.js";import{i as N,n as P,r as F,t as I}from"./user-group-fill-627M-87q.js";import{n as L,r as ee,t as te}from"./v2-launchpad-illustration-CRqmBreZ.js";var ne=s(),R=t(r(),1),z=o(),B=c,V={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#eae9e8`,emphasis:`#2f3130`,successFg:`#4b7d04`,blue600:`#698cd3`,blue100:`#f3f6fb`,green600:`#4b7d04`,green100:`#f0f3e3`,closedBg:`#fdfdfd`},re=`linear-gradient(172.5deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,ie=`linear-gradient(to right, #f4f5fc 0%, rgba(244, 245, 252, 0.65) 45%, rgba(244, 245, 252, 0.35) 72%, rgba(255, 255, 255, 0.92) 90%, #ffffff 100%)`,ae=`linear-gradient(to right, rgba(240, 243, 227, 0.55) 0%, rgba(240, 243, 227, 0.28) 45%, rgba(255, 255, 255, 0.92) 82%, #ffffff 100%)`,H=`cubic-bezier(0.16, 1, 0.3, 1)`,U=420,oe=1e3,W=320,se=507,ce=6,le=i`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ue=i`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,de=e.div`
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
`,fe=e.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`,pe=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;
`,me=e.nav`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${V.descFg};
`,he=e.h1`
  margin: 0;
  max-width: 560px;
  font-size: 26px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: 0.3536px;
  color: ${V.defaultFg};
`,ge=e.div`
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
`,_e=e.div`
  width: 300px;
  max-width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,ve=e.div`
  height: 100%;
  background: ${V.successFg};
  border-radius: 6px;
  transition: width 0.4s ${H};
`,ye=e(T)`
  && {
    margin: 0;
    color: ${V.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,be=e.section`
  width: 100%;
`,xe=e.div`
  border: 1px solid ${V.cardBorder};
  border-radius: 16px;
  background: ${B.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`,Se=e.div`
  position: relative;
  border-bottom: 1px solid ${V.cardBorder};
  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }
`,Ce=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`0fr`:`1fr`};
  transition: grid-template-rows ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,we=e.div`
  overflow: hidden;
  min-height: 0;
`,Te=e.button`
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

  ${({$done:e})=>e&&n`
      background-image: ${re};
    `}

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: 1;
  }
`,Ee=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,De=e.div`
  overflow: hidden;
  min-height: 0;
`,G=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Oe=e.div`
  display: flex;
  align-items: center;
  gap: ${({$done:e})=>e?`2px`:`8px`};
  flex-shrink: 0;
`,ke=e.span`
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
`,K=e.button`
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
`,Ae=e.div`
  position: relative;
  display: flex;
  align-items: stretch;
  height: ${W}px;
  max-height: ${W}px;
  background: ${({$done:e})=>e?ae:ie};
  overflow: hidden;
  transition: background ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,je=e.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: ${ce}px;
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
`,Me=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: ${W}px;
  padding: 20px 20px 20px 40px;
  box-sizing: border-box;
`,Ne=e.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  animation: ${ue} ${U}ms ${H} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Pe=e.h3`
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.45px;
  color: ${V.defaultFg};
`,Fe=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  animation: ${le} ${U}ms ${H} 80ms both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ie=e.div`
  flex: 0 0 ${se}px;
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
`,Le=e.div`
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
`,q=e.div`
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.48);
`,Re=e.button`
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
`,ze=e.button`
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
`,J=e.button`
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
`,Be=e(J)`
  background: ${V.emphasis};
  color: ${B.white};
`,Ve=e(J)`
  background: transparent;
  color: ${V.emphasis};
`,He=e(J)`
  background: rgba(141, 89, 177, 0.96);
  color: ${B.white};
`,Ue=e.button`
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
`,We=e.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Ge=e.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: ${V.emphasis};
`,Ke=e.span`
  font-size: 12px;
  line-height: 16px;
  color: ${V.eyebrowFg};
`,Y={"ai-agent":`./animation.gif`,knowledge:E,default:te},X=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent questions`,icon:N,variant:`primary`}]},{id:`knowledge`,title:`Keep answers consistent`,description:`Build your knowledge base so AI, your team, and customers all pull from one source.`,actions:[{label:`Review knowledge`,icon:F,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:P,variant:`primary`},{label:`Share support email`,sublabel:`support@joescoffee.zendesk.com`,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Your team is in and trying it out.`,actions:[{label:`Invite team`,icon:I,variant:`primary`}]}],Z=X.length;function qe(e){if(e.variant===`purple`){let t=e.icon;return(0,z.jsxs)(He,{type:`button`,onClick:e.onClick,children:[t&&(0,z.jsx)(t,{"aria-hidden":`true`}),e.label]},e.label)}if(e.variant===`share-email`)return(0,z.jsxs)(Ue,{type:`button`,onClick:e.onClick,children:[(0,z.jsx)(L,{"aria-hidden":`true`}),(0,z.jsxs)(We,{children:[(0,z.jsx)(Ge,{children:e.label}),(0,z.jsx)(Ke,{children:e.sublabel})]})]},e.label);let t=e.variant===`primary`?Be:Ve,n=e.icon,r=e.iconEnd;return(0,z.jsxs)(t,{type:`button`,onClick:e.onClick,children:[n&&(0,z.jsx)(n,{"aria-hidden":`true`}),e.label,r&&(0,z.jsx)(r,{"aria-hidden":`true`})]},e.label)}var Q=(0,R.forwardRef)(function({task:e,open:t,done:n,hidden:r=!1,actions:i,onToggle:a,onToggleDone:o},s){let c=Y[e.id]||Y.default;return(0,z.jsxs)(Se,{ref:s,"data-task-id":e.id,$hidden:r,children:[(0,z.jsx)(Ce,{$open:t,children:(0,z.jsx)(we,{children:(0,z.jsxs)(Te,{type:`button`,$open:t,$done:n,onClick:a,"aria-expanded":t,tabIndex:t?-1:0,children:[(0,z.jsxs)(G,{children:[(0,z.jsx)(b,{isBold:!0,style:{margin:0,color:V.defaultFg},children:e.title}),(0,z.jsx)(T,{style:{margin:0,color:V.descFg},children:e.description})]}),(0,z.jsxs)(Oe,{$done:n,children:[n&&(0,z.jsx)(K,{type:`button`,onClick:e=>{e.stopPropagation(),o(e)},"aria-label":`Mark as not done`,children:(0,z.jsx)(g,{"aria-hidden":`true`})}),(0,z.jsx)(ke,{$open:t,"aria-hidden":`true`,children:(0,z.jsx)(p,{})})]})]})})}),(0,z.jsx)(Ee,{$open:t,"aria-hidden":!t,children:(0,z.jsx)(De,{children:(0,z.jsxs)(Ae,{$done:n,children:[(0,z.jsx)(je,{$open:t,$done:n,"aria-hidden":`true`}),(0,z.jsx)(Me,{children:t&&(0,z.jsxs)(Ne,{children:[(0,z.jsxs)(G,{children:[(0,z.jsx)(Pe,{children:e.title}),(0,z.jsx)(T,{style:{margin:0,color:V.descFg},children:e.description})]}),i.length>0&&(0,z.jsx)(Fe,{children:i.map(e=>qe(e))})]},e.id)}),(0,z.jsx)(Ie,{$open:t,$done:n,$knowledgeVisual:e.id===`knowledge`,children:(0,z.jsx)(`img`,{src:c,alt:``})}),(0,z.jsxs)(Le,{$open:t,children:[!n&&(0,z.jsx)(q,{children:(0,z.jsxs)(Re,{type:`button`,onClick:o,"aria-label":`Mark as done`,children:[(0,z.jsx)(ee,{"aria-hidden":`true`}),`Mark as done`]})}),n&&(0,z.jsx)(q,{children:(0,z.jsx)(K,{type:`button`,onClick:o,"aria-label":`Mark as not done`,children:(0,z.jsx)(g,{"aria-hidden":`true`})})}),(0,z.jsx)(q,{children:(0,z.jsx)(ze,{type:`button`,onClick:a,"aria-label":`Collapse`,children:(0,z.jsx)(p,{"aria-hidden":`true`})})})]})]})})})]})});function $(){let e=X[0];return(0,z.jsx)(Q,{task:e,open:!1,done:!0,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Je({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,R.useRef)(e).current,a=r&&!i,[o,s]=(0,R.useState)(X[0].id),[c,l]=(0,R.useState)({}),[u,d]=(0,R.useState)(null),f=(0,R.useRef)(c),p=(0,R.useRef)(0);(0,R.useEffect)(()=>{f.current=c},[c]),(0,R.useEffect)(()=>()=>window.clearTimeout(p.current),[]);let m=(0,R.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]);(0,R.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let h=e=>{s(t=>t===e?null:e)},g=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(p.current),l(t=>({...t,[e]:!1}));return}l(t=>({...t,[e]:!0})),window.clearTimeout(p.current),p.current=window.setTimeout(()=>{let t=f.current,n=X.findIndex(t=>t.id===e),r=[...X.slice(n+1),...X.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},oe)},_=X.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),b=_===Z,[w,T]=(0,R.useState)(null),[E,A]=(0,R.useState)(!1),j=(0,R.useRef)(!1);(0,R.useEffect)(()=>{b&&!j.current&&(j.current=!0,T(`nice-work`))},[b]);let M=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent questions`?{...t,onClick:()=>d(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>d(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>d(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>d(`connect-email`)}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>d(`invite-team`)}:t),N=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,z.jsx)(Q,{task:e,open:!a&&o===e.id,done:!1,actions:!a&&o===e.id?M(e):[],onToggle:()=>h(e.id),onToggleDone:t=>g(e.id,t)},e.id);if(s&&i)return(0,z.jsx)(Q,{ref:n,task:e,open:!1,done:!0,hidden:!t,actions:M(e),onToggle:()=>h(e.id),onToggleDone:t=>g(e.id,t)},e.id);let c=!a&&o===e.id,l=m(e.id);return(0,z.jsx)(Q,{task:e,open:c,done:l,actions:c?M(e):[],onToggle:()=>h(e.id),onToggleDone:t=>g(e.id,t)},e.id)};return E?(0,z.jsx)(C,{}):(0,z.jsxs)(de,{"aria-label":`Launchpad`,children:[(0,z.jsxs)(fe,{children:[(0,z.jsxs)(pe,{children:[(0,z.jsx)(me,{"aria-label":`Breadcrumb`,children:(0,z.jsx)(`span`,{"aria-current":`page`,children:`Launchpad`})}),(0,z.jsx)(he,{children:`Unlock the full potential of Zendesk`})]}),(0,z.jsxs)(ge,{children:[(0,z.jsxs)(ye,{children:[_,` of `,Z,` completed`]}),(0,z.jsx)(_e,{children:(0,z.jsx)(ve,{style:{width:`${_/Z*100}%`}})})]})]}),(0,z.jsx)(be,{children:(0,z.jsx)(xe,{children:X.map(e=>N(e))})}),u===`articles`&&(0,z.jsx)(O,{includeCrawlerFirst:!0,onClose:()=>d(null),onResolved:()=>d(null)}),u===`add`&&(0,z.jsx)(S,{onClose:()=>d(null)}),u===`ask-agent`&&(0,z.jsx)(x,{onClose:()=>d(null)}),u===`connect-email`&&(0,z.jsx)(D,{onClose:()=>d(null)}),u===`invite-team`&&(0,z.jsx)(k,{onClose:()=>d(null)}),w===`nice-work`&&(0,z.jsx)(v,{onKeepGoing:()=>T(`plans`),onClose:()=>T(null)}),w===`plans`&&(0,z.jsx)(y,{onNotNow:()=>A(!0),onClose:()=>T(null)})]})}var Ye={...l,borderRadii:{...l.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Xe(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Ze=a`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Qe=e.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,$e=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,et=e.div`
  display: flex;
`,tt=e.main`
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
`;function nt(){let[e,t]=(0,R.useState)(0),[n,r]=(0,R.useState)(`admin-center`),[i,a]=(0,R.useState)(!1),[o,s]=j(`welcome`),[c,l]=(0,R.useState)(0),[p,g]=(0,R.useState)(!1),[v,y]=(0,R.useState)(0),[b,x]=(0,R.useState)(null),[S,T]=(0,R.useState)(!0),[E,D]=(0,R.useState)(!1),O=(0,R.useRef)(null),k=(0,R.useRef)(null),M=e=>{r(e),t(0),a(!1)},N=()=>{g(!1),s(`launchpad`),l(e=>e+1)},P=()=>{s(`launchpad`),g(!0)},F=()=>{g(!1)},I=()=>{y(e=>e+1),T(!1),D(!0)};(0,R.useLayoutEffect)(()=>{if(!E)return;D(!1);let e=O.current,t=k.current;if(!e||!t||Xe()){g(!1),T(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();x({source:n,target:r}),g(!1)},[E]);let L=(0,R.useCallback)(()=>{x(null),T(!0)},[]);return(0,z.jsxs)(u,{theme:Ye,children:[(0,z.jsx)(Ze,{}),(0,z.jsxs)(Qe,{children:[(0,z.jsx)(f,{currentProduct:n,onProductChange:M}),(0,z.jsxs)($e,{children:[(0,z.jsxs)(et,{children:[(0,z.jsx)(d,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,z.jsx)(m,{}),n===`ai-agents`&&i&&(0,z.jsx)(h,{})]}),(0,z.jsx)(tt,{children:(()=>{switch(o){case`welcome`:return(0,z.jsx)(A,{onComplete:P,onSkip:N},c);case`post-trial`:return(0,z.jsx)(C,{},c);default:return(0,z.jsx)(Je,{dropInKey:v,topSectionReady:S,firstSlotRef:k,welcomeActive:p},c)}})()})]}),p&&(0,z.jsx)(_,{onClose:F,onComplete:I,cardRef:O,doneCard:$,doneWidth:1120}),b&&(0,z.jsx)(w,{source:b.source,target:b.target,onDone:L,children:(0,z.jsx)($,{})})]})]})}(0,ne.createRoot)(document.getElementById(`root`)).render((0,z.jsxs)(R.StrictMode,{children:[(0,z.jsx)(nt,{}),(0,z.jsx)(M,{})]}));