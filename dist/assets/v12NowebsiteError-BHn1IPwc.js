import{a as e,c as t,f as n,n as r,r as i,t as a,u as o}from"./jsx-runtime-CVKsFo_p.js";import{t as s}from"./PrototypeToolsGate-3rb0__1m.js";import{t as c}from"./Button-BAh-k1QB.js";import{n as l,t as u}from"./logo-zendesk-fill-DnxdpNv8.js";import{a as d,c as f,i as p,n as m,o as h,r as g,s as _,t as v}from"./businessDescription-7FfKfYcC.js";import{t as y}from"./ThemeProvider-BRS6lIgd.js";/* empty css             */import{n as b,t as x}from"./flora-csGJYo9D.js";var S=t(),C=n(o(),1),w=a(),T=i`
  html, body, #root {
    width: 100%;
    min-height: 100%;
    margin: 0;
    background: ${({theme:e})=>x(e,`canvas`)};
  }

  body {
    overflow: auto;
  }

  * {
    box-sizing: border-box;
  }
`,E=r`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`,D=e.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px 64px;
  color: ${({theme:e})=>x(e,`titleFg`)};
  font-family: ${({theme:e})=>e.fonts.system};
`,O=e.div`
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  animation: ${E} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,k=e.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  color: ${({theme:e})=>x(e,`titleFg`)};

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`,A=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`,j=e.h1`
  margin: 0;
  ${b.h1}
  color: ${({theme:e})=>x(e,`titleFg`)};
`,M=e.p`
  margin: 0;
  ${b.md}
  color: ${({theme:e})=>x(e,`titleFg`)};
`,N=e(l)`
  width: 100%;
  text-align: left;
`,P=e(f)`
  min-height: 120px;
  resize: vertical;
`,F=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`,I=e.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 28px;
  max-width: 480px;
`,L=e.button`
  appearance: none;
  border: 1px solid
    ${({theme:e,$active:t})=>t?x(e,`titleFg`):x(e,`border`)};
  background: ${({theme:e,$active:t})=>t?x(e,`surface`):`transparent`};
  color: ${({theme:e})=>x(e,`titleFg`)};
  border-radius: 999px;
  padding: 6px 12px;
  ${b.sm}
  font-weight: 600;
  cursor: pointer;
`,R={insufficient:`Too short`,gibberish:`Gibberish`,inappropriate:`Inappropriate`,moderation:`After review`};function z({initialReason:e,onResolved:t,onBack:n,showReasonSwitcher:r=!0}){let[i,a]=(0,C.useState)(()=>e||d(typeof window<`u`?window.location.search:``)),[o,s]=(0,C.useState)(()=>h(e||d(typeof window<`u`?window.location.search:``))?`moderation`:null),[f,y]=(0,C.useState)(()=>g[i]||``);(0,C.useEffect)(()=>{y(g[i]||``),s(h(i)?i:null)},[i]),(0,C.useEffect)(()=>{if(typeof window>`u`||!r)return;let e=new URL(window.location.href);e.searchParams.set(`reason`,i),window.history.replaceState({},``,`${e.pathname}${e.search}`)},[i,r]);let b=(0,C.useMemo)(()=>p(f),[f]),x=b.ok?o||null:b.reason,S=x?v[x]||v.insufficient:null,T=!!S,E=()=>{let e=p(f);if(!e.ok){s(null),a(e.reason);return}let n=_(f);n.ok?(s(null),t?.(f)):(s(n.reason),a(n.reason))},z=e=>{a(e)};return(0,w.jsxs)(D,{children:[(0,w.jsxs)(O,{children:[(0,w.jsx)(k,{children:(0,w.jsx)(u,{role:`img`,"aria-label":`Zendesk`})}),(0,w.jsxs)(A,{children:[(0,w.jsx)(j,{id:`v12-nowebsite-error-title`,children:T?S.title:`Tell us about your business`}),(0,w.jsx)(M,{children:`We’ll use this to set up your trial and help your AI agent answer customers.`})]}),(0,w.jsxs)(N,{children:[(0,w.jsx)(l.Label,{htmlFor:`v12-nowebsite-error-desc`,children:`Enter 3-5 sentences about what your business does.`}),(0,w.jsx)(P,{id:`v12-nowebsite-error-desc`,value:f,validation:T?`error`:void 0,onChange:e=>{let t=e.target.value;y(t),o&&t.trim()!==(g[o]||``).trim()&&s(null)},minRows:4,autoFocus:!0}),T?(0,w.jsx)(l.Message,{validation:`error`,role:`alert`,children:S.message}):(0,w.jsx)(l.Hint,{children:h(i)?`Looks clear of the last review issue — submit to continue.`:`Looks good — continue to personalize your trial.`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(c,{isPrimary:!0,isStretched:!0,disabled:!f.trim(),onClick:E,children:T?`Try again`:`Next`}),(0,w.jsx)(c,{isBasic:!0,onClick:()=>{n?n():typeof window<`u`&&(window.location.href=`../`)},children:`Go back`})]})]}),r?(0,w.jsx)(I,{"aria-label":`Preview error reasons`,children:m.map(e=>(0,w.jsx)(L,{type:`button`,$active:i===e,onClick:()=>z(e),children:R[e]},e))}):null]})}function B(){return(0,w.jsxs)(y,{children:[(0,w.jsx)(T,{}),(0,w.jsx)(z,{onResolved:()=>{window.location.href=`../?v12Frame=05d-desc-skeleton`}})]})}(0,S.createRoot)(document.getElementById(`root`)).render((0,w.jsxs)(C.StrictMode,{children:[(0,w.jsx)(B,{}),(0,w.jsx)(s,{})]}));