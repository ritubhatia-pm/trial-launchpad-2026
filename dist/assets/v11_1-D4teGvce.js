import{a as e,d as t,l as n,n as r,r as i,t as a}from"./jsx-runtime-DnFORT_7.js";import{t as o}from"./src-CNyK9DRa.js";import{m as s}from"./StyledBaseIcon-q87OpsiM.js";import{t as c}from"./ThemeProvider-80aQt4-E.js";import{a as l,c as u,o as d,s as f}from"./check-circle-fill-DTZl2hL9.js";import{t as p}from"./PrototypeToolsGate-D1NxwRvH.js";import{i as m}from"./V7PostTrialLaunchpad-CvI6vPOi.js";import{n as h,r as g,t as _}from"./AgentFloater-BHJWssh1.js";var v=o(),y=t(n(),1),b=a(),x=r`
  0% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) rotate(0deg) scale(1);
  }
  80% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx), 110vh, 0) rotate(var(--rot)) scale(0.85);
  }
`,S=e.div`
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: 1200;
  overflow: hidden;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`,C=e.span`
  position: absolute;
  top: -12px;
  left: ${({$left:e})=>e}%;
  width: ${({$w:e})=>e}px;
  height: ${({$h:e})=>e}px;
  border-radius: ${({$round:e})=>e?`50%`:`2px`};
  background: ${({$color:e})=>e};
  --dx: ${({$dx:e})=>e}px;
  --rot: ${({$rot:e})=>e}deg;
  animation: ${x} ${({$duration:e})=>e}ms cubic-bezier(0.22, 0.61, 0.36, 1)
    ${({$delay:e})=>e}ms both;
`,w=[`#037f52`,`#1f73b7`,`#8d59b1`,`#d93f4c`,`#f5c518`,`#2f3130`,`#03363d`,`#afd0ee`];function T({count:e=200}){let t=(0,y.useMemo)(()=>Array.from({length:e},(e,t)=>({id:t,left:(t*37+t%9*11)%1e3/10,w:5+t%7,h:4+t%6,color:w[t%w.length],delay:t%28*42,duration:2e3+t%10*200,dx:(t%13-6)*32,rot:(t%2==0?1:-1)*(200+t%9*48),round:t%4==0})),[e]);return(0,b.jsx)(S,{"aria-hidden":`true`,children:t.map(e=>(0,b.jsx)(C,{$left:e.left,$w:e.w,$h:e.h,$color:e.color,$delay:e.delay,$duration:e.duration,$dx:e.dx,$rot:e.rot,$round:e.round},e.id))})}var E={...s,borderRadii:{...s.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}},D=i`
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
`,O=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
`,k=e.header`
  flex-shrink: 0;
`,A=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,j=e.nav`
  display: flex;
  flex-shrink: 0;
`,M=e.main`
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
`;function N(){let[e,t]=(0,y.useState)(`onboarding`),[n,r]=(0,y.useState)(null),[i,a]=(0,y.useState)(!1),[o,s]=(0,y.useState)(!1),[p,v]=(0,y.useState)(!1),[x,S]=(0,y.useState)(0),[C,w]=(0,y.useState)(`admin-center`),[N,P]=(0,y.useState)(!1),F=e===`onboarding`;(0,y.useEffect)(()=>{if(!p)return;let e=window.setTimeout(()=>v(!1),3200);return()=>window.clearTimeout(e)},[p]),(0,y.useEffect)(()=>{if(!F)return;let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e}},[F]);let I=e=>{r(e),t(`launchpad`),s(!0);let n=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;n||v(!0),window.setTimeout(()=>a(!0),n?80:420)},L=()=>a(!1);return(0,b.jsxs)(c,{theme:E,children:[(0,b.jsx)(D,{}),(0,b.jsxs)(O,{children:[(0,b.jsx)(k,{children:(0,b.jsx)(u,{currentProduct:C,onProductChange:e=>{w(e),S(0),P(!1)}})}),(0,b.jsxs)(A,{children:[(0,b.jsxs)(j,{"aria-label":`Admin Center`,children:[(0,b.jsx)(l,{currentProduct:C,activeNavItem:x,setActiveNavItem:S,isSubnavExpanded:N,setIsSubnavExpanded:P}),C===`knowledge`&&N&&(0,b.jsx)(d,{}),C===`ai-agents`&&N&&(0,b.jsx)(f,{})]}),(0,b.jsx)(M,{id:`launchpad-main`,tabIndex:-1,children:(0,b.jsx)(m,{topSectionReady:!F,profile:n,welcomeActive:F||i})})]}),F?(0,b.jsx)(g,{presentation:`modal`,onComplete:I}):null,p?(0,b.jsx)(T,{count:220}):null,o&&n?(0,b.jsx)(_,{hidden:i,onClick:()=>a(!0)}):null,i&&n?(0,b.jsx)(h,{profile:n,onClose:L,onDone:L}):null]})]})}(0,v.createRoot)(document.getElementById(`root`)).render((0,b.jsxs)(y.StrictMode,{children:[(0,b.jsx)(N,{}),(0,b.jsx)(p,{})]}));