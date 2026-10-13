import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{At as t,It as n,Nt as r,Pt as i,Vt as a,ct as o,dt as s,gt as c,lt as l,ut as u,zt as d}from"./LaunchpadMainContent-B5wAvUhx.js";import{t as f}from"./ThemeProvider-RSyzPsBv.js";import{n as p,r as m,t as h}from"./AgentFloater--0KsvwwN.js";import{r as g}from"./V7PostTrialLaunchpad-DDXxSCf0.js";var _=d(),v=e(a(),1),y=c(),b=r`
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
`,x=n.div`
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: 1200;
  overflow: hidden;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`,S=n.span`
  position: absolute;
  top: -12px;
  left: ${({$left:e})=>e}%;
  width: ${({$w:e})=>e}px;
  height: ${({$h:e})=>e}px;
  border-radius: ${({$round:e})=>e?`50%`:`2px`};
  background: ${({$color:e})=>e};
  --dx: ${({$dx:e})=>e}px;
  --rot: ${({$rot:e})=>e}deg;
  animation: ${b} ${({$duration:e})=>e}ms cubic-bezier(0.22, 0.61, 0.36, 1)
    ${({$delay:e})=>e}ms both;
`,C=[`#037f52`,`#1f73b7`,`#8d59b1`,`#d93f4c`,`#f5c518`,`#2f3130`,`#03363d`,`#afd0ee`];function w({count:e=200}){let t=(0,v.useMemo)(()=>Array.from({length:e},(e,t)=>({id:t,left:(t*37+t%9*11)%1e3/10,w:5+t%7,h:4+t%6,color:C[t%C.length],delay:t%28*42,duration:2e3+t%10*200,dx:(t%13-6)*32,rot:(t%2==0?1:-1)*(200+t%9*48),round:t%4==0})),[e]);return(0,y.jsx)(x,{"aria-hidden":`true`,children:t.map(e=>(0,y.jsx)(S,{$left:e.left,$w:e.w,$h:e.h,$color:e.color,$delay:e.delay,$duration:e.duration,$dx:e.dx,$rot:e.rot,$round:e.round},e.id))})}var T={...t,borderRadii:{...t.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}},E=i`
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
`,D=n.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
`,O=n.header`
  flex-shrink: 0;
`,k=n.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,A=n.nav`
  display: flex;
  flex-shrink: 0;
`,j=n.main`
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
`;function M(){let[e,t]=(0,v.useState)(`onboarding`),[n,r]=(0,v.useState)(null),[i,a]=(0,v.useState)(!1),[c,d]=(0,v.useState)(!1),[_,b]=(0,v.useState)(!1),[x,S]=(0,v.useState)(0),[C,M]=(0,v.useState)(`admin-center`),[N,P]=(0,v.useState)(!1),F=e===`onboarding`;(0,v.useEffect)(()=>{if(!_)return;let e=window.setTimeout(()=>b(!1),3200);return()=>window.clearTimeout(e)},[_]),(0,v.useEffect)(()=>{if(!F)return;let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e}},[F]);let I=e=>{r(e),t(`launchpad`),d(!0);let n=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;n||b(!0),window.setTimeout(()=>a(!0),n?80:420)},L=()=>{t(`launchpad`),r(null),d(!1),a(!1)},R=()=>a(!1);return(0,y.jsxs)(f,{theme:T,children:[(0,y.jsx)(E,{}),(0,y.jsxs)(D,{children:[(0,y.jsx)(O,{children:(0,y.jsx)(s,{currentProduct:C,onProductChange:e=>{M(e),S(0),P(!1)}})}),(0,y.jsxs)(k,{children:[(0,y.jsxs)(A,{"aria-label":`Admin Center`,children:[(0,y.jsx)(o,{currentProduct:C,activeNavItem:x,setActiveNavItem:S,isSubnavExpanded:N,setIsSubnavExpanded:P}),C===`knowledge`&&N&&(0,y.jsx)(l,{}),C===`ai-agents`&&N&&(0,y.jsx)(u,{})]}),(0,y.jsx)(j,{id:`launchpad-main`,tabIndex:-1,children:(0,y.jsx)(g,{topSectionReady:!F,welcomeActive:F||i})})]}),F?(0,y.jsx)(m,{presentation:`modal`,onComplete:I,onSkip:L}):null,_?(0,y.jsx)(w,{count:220}):null,c&&n?(0,y.jsx)(h,{hidden:i,onClick:()=>a(!0)}):null,i&&n?(0,y.jsx)(p,{profile:n,onClose:R,onDone:R}):null]})]})}(0,_.createRoot)(document.getElementById(`root`)).render((0,y.jsx)(v.StrictMode,{children:(0,y.jsx)(M,{})}));