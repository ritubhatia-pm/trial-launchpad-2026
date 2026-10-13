import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{At as t,It as n,Vt as r,ct as i,dt as a,ft as o,gt as s,jt as c,lt as l,mt as u,n as d,ut as f,x as p,zt as m}from"./LaunchpadMainContent-B5wAvUhx.js";import{t as h}from"./ThemeProvider-RSyzPsBv.js";import{t as g}from"./PrototypeNav-DOUty7b-.js";import{t as _}from"./TrialWelcome-DDRf7iPw.js";var v=e(r(),1),y=m(),b=s(),x={descFg:`#68737d`,cardBorder:`#eae9e8`,eyebrowFg:`#646864`,surface:c.white},S=n.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  flex: 1;
  min-height: 0;
  align-self: stretch;
  padding: 40px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px;
  }
`,C=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 480px;
  padding: 48px 40px;
  box-sizing: border-box;
  text-align: center;
  background: ${x.surface};
  border: 1px solid ${x.cardBorder};
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 480px) {
    padding: 32px 24px;
  }
`,w=n.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${x.eyebrowFg};
`;function T({eyebrow:e,title:t,description:n}){return(0,b.jsx)(S,{children:(0,b.jsxs)(C,{children:[(0,b.jsx)(w,{children:e}),(0,b.jsx)(o,{tag:`h1`,style:{margin:0,fontSize:`24px`,lineHeight:`30px`},children:t}),(0,b.jsx)(u,{style:{margin:0,color:x.descFg},children:n})]})})}function E(){return(0,b.jsx)(T,{eyebrow:`Prototype`,title:`Post-trial launchpad`,description:`This screen hasn't been designed yet — it's a placeholder for the upcoming Post-trial launchpad experience.`})}var D={...t,borderRadii:{...t.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}},O=n.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,k=n.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,A=n.div`
  display: flex;
`,j=n.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  margin-top: 4px;
  isolation: isolate;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  flex: 1;
  align-self: stretch;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;function M(){let[e,t]=(0,v.useState)(0),[n,r]=(0,v.useState)(`admin-center`),[o,s]=(0,v.useState)(!1),[c,u]=(0,v.useState)(`launchpad`),[m,y]=(0,v.useState)(0),[x,S]=(0,v.useState)(!1),[C,w]=(0,v.useState)(0),T=e=>{r(e),t(0),s(!1)},M=e=>{S(!1),u(e),y(e=>e+1)},N=()=>{u(`launchpad`),S(!0)};return(0,b.jsx)(h,{theme:D,children:(0,b.jsxs)(O,{children:[(0,b.jsx)(a,{currentProduct:n,onProductChange:T}),(0,b.jsxs)(k,{children:[(0,b.jsxs)(A,{children:[(0,b.jsx)(i,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:o,setIsSubnavExpanded:s}),n===`knowledge`&&o&&(0,b.jsx)(l,{}),n===`ai-agents`&&o&&(0,b.jsx)(f,{})]}),(0,b.jsx)(j,{children:(()=>{switch(c){case`welcome`:return(0,b.jsx)(_,{onComplete:N},m);case`post-trial`:return(0,b.jsx)(E,{},m);default:return(0,b.jsx)(d,{},m)}})()})]}),(0,b.jsx)(g,{current:c,onSelect:M}),x&&(0,b.jsx)(p,{onClose:()=>S(!1)})]})})}(0,y.createRoot)(document.getElementById(`root`)).render((0,b.jsx)(v.StrictMode,{children:(0,b.jsx)(M,{})}));