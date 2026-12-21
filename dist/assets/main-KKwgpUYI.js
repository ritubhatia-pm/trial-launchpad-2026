import{a as e,d as t,l as n,t as r}from"./jsx-runtime-DnFORT_7.js";import{t as i}from"./src-CNyK9DRa.js";import{_ as a,g as o}from"./StyledBaseIcon-TKaZF6oK.js";import{t as s}from"./ThemeProvider-CtO4wVjW.js";import{a as c,c as l,o as u,s as d}from"./check-circle-fill-CsjAEf_8.js";import{C as f,Q as p,et as m,n as h}from"./LaunchpadMainContent-Cx9jVE3n.js";import{t as g}from"./TrialWelcome-D0-KyXPC.js";import{o as _}from"./prototypeCatalog-BOLbTsZ_.js";import{t as v}from"./PrototypeToolsGate-NmcJrFyJ.js";var y=t(n(),1),b=i(),x=r(),S={descFg:`#68737d`,cardBorder:`#eae9e8`,eyebrowFg:`#646864`,surface:a.white},C=e.div`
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
`,w=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 480px;
  padding: 48px 40px;
  box-sizing: border-box;
  text-align: center;
  background: ${S.surface};
  border: 1px solid ${S.cardBorder};
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 480px) {
    padding: 32px 24px;
  }
`,T=e.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${S.eyebrowFg};
`;function E({eyebrow:e,title:t,description:n}){return(0,x.jsx)(C,{children:(0,x.jsxs)(w,{children:[(0,x.jsx)(T,{children:e}),(0,x.jsx)(p,{tag:`h1`,style:{margin:0,fontSize:`24px`,lineHeight:`30px`},children:t}),(0,x.jsx)(m,{style:{margin:0,color:S.descFg},children:n})]})})}function D(){return(0,x.jsx)(E,{eyebrow:`Prototype`,title:`Post-trial launchpad`,description:`This screen hasn't been designed yet — it's a placeholder for the upcoming Post-trial launchpad experience.`})}var O={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}},k=e.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,A=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,j=e.div`
  display: flex;
`,M=e.main`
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
`;function N(){let[e,t]=(0,y.useState)(0),[n,r]=(0,y.useState)(`admin-center`),[i,a]=(0,y.useState)(!1),[o,p]=_(`launchpad`),[m,v]=(0,y.useState)(!1),b=e=>{r(e),t(0),a(!1)},S=()=>{p(`launchpad`),v(!0)};return(0,x.jsx)(s,{theme:O,children:(0,x.jsxs)(k,{children:[(0,x.jsx)(l,{currentProduct:n,onProductChange:b}),(0,x.jsxs)(A,{children:[(0,x.jsxs)(j,{children:[(0,x.jsx)(c,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,x.jsx)(u,{}),n===`ai-agents`&&i&&(0,x.jsx)(d,{})]}),(0,x.jsx)(M,{children:(()=>{switch(o){case`welcome`:return(0,x.jsx)(g,{onComplete:S});case`post-trial`:return(0,x.jsx)(D,{});default:return(0,x.jsx)(h,{})}})()})]}),m&&(0,x.jsx)(f,{onClose:()=>v(!1)})]})})}(0,b.createRoot)(document.getElementById(`root`)).render((0,x.jsxs)(y.StrictMode,{children:[(0,x.jsx)(N,{}),(0,x.jsx)(v,{})]}));