import{a as e,c as t,f as n,i as r,n as i,r as a,t as o,u as s}from"./jsx-runtime-CVKsFo_p.js";import{t as c}from"./PrototypeToolsGate-CDn8Q2vY.js";/* empty css             */import{n as l,t as u}from"./variants-DjZU75pW.js";var d=n(s(),1),f=t(),p=o(),m=i`
  0%, 100% { box-shadow: 0 0 0 0 rgba(47, 57, 65, 0.35); transform: scale(1); }
  50% { box-shadow: 0 0 0 5px rgba(47, 57, 65, 0.08); transform: scale(1.04); }
`,h=i`
  0%, 100% { background: #eef3fb; }
  50% { background: #dce7f8; }
`,g=i`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.8; }
`,_=e.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  border: 1px solid #e3e6e8;
  background: #f4f6f7;
  overflow: hidden;
  margin-bottom: 12px;
`,v=e.div`
  position: absolute;
  left: 10%;
  right: 10%;
  top: 18%;
  bottom: 18%;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #e8ebed;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 10px;
  box-sizing: border-box;

  ${({$breathe:e})=>e&&r`
      animation: ${h} 2.2s ease-in-out infinite;
      border-color: rgba(105, 140, 211, 0.45);
    `}

  ${({$staticFocus:e})=>e&&r`
      background: #eef3fb;
      border-color: rgba(105, 140, 211, 0.35);
    `}
`,y=e.div`
  width: 42%;
  height: 18px;
  border-radius: 99px;
  background: #2f3941;
  position: relative;
  z-index: 2;

  ${({$breathe:e})=>e&&r`
      animation: ${m} 2.2s ease-in-out infinite;
    `}
`,b=e.div`
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background: rgba(16, 24, 32, 0.4);
  -webkit-mask-image: radial-gradient(
    ellipse 48px 22px at 28% 78%,
    transparent 0%,
    transparent 45%,
    #000 80%
  );
  mask-image: radial-gradient(
    ellipse 48px 22px at 28% 78%,
    transparent 0%,
    transparent 45%,
    #000 80%
  );
  animation: ${g} 2.4s ease-in-out infinite;
  pointer-events: none;
  z-index: 1;
`,x=e.div`
  position: absolute;
  left: 10%;
  right: 10%;
  top: 8%;
  height: 6px;
  border-radius: 99px;
  background: #d8dcde;
  opacity: 0.55;
`;function S({kind:e}){return(0,p.jsxs)(_,{"aria-hidden":`true`,children:[(0,p.jsx)(x,{}),(0,p.jsxs)(v,{$staticFocus:e===`cta-breathe`||e===`cta-mask`,$breathe:e===`card-breathe`,children:[e===`cta-mask`?(0,p.jsx)(b,{}):null,(0,p.jsx)(y,{$breathe:e===`cta-breathe`||e===`card-breathe`})]})]})}var C=a`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: #f8f9f9;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
`,w=e.main`
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 24px 72px;
`,T=e.h1`
  margin: 0 0 8px;
  font-size: 26px;
  line-height: 1.25;
  color: #2f3941;
`,E=e.p`
  margin: 0 0 28px;
  color: #68737d;
  font-size: 15px;
  line-height: 1.5;
`,D=e.section`
  margin-bottom: 36px;
`,O=e.h2`
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 600;
  color: #2f3941;
`,k=e.p`
  margin: 0 0 14px;
  color: #68737d;
  font-size: 13px;
  line-height: 1.45;
`,A=e.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`,j=e.div`
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  padding: 14px;
  display: flex;
  flex-direction: column;
`,M=e(j)`
  grid-column: 1 / -1;
  max-width: 420px;
`,N=e.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
`,P=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  height: 22px;
  padding: 0 10px;
  border-radius: 99px;
  background: #ecf9f9;
  color: #0b7375;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
`,F=e.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #2f3941;
  line-height: 1.3;
`,I=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
`,L=e.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  text-align: center;

  ${({$primary:e})=>e?`
    background: #2f3941;
    color: #fff;
    border: 1px solid #2f3941;
  `:`
    background: #fff;
    color: #2f3941;
    border: 1px solid #d8dcde;
  `}
`;function R(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(C,{}),(0,p.jsxs)(w,{children:[(0,p.jsx)(T,{children:`Engagement options`}),(0,p.jsx)(E,{children:`Latest Launchpad content, plus a few ways to draw attention to unfinished essentials.`}),(0,p.jsxs)(D,{children:[(0,p.jsx)(O,{children:`Content baseline`}),(0,p.jsx)(k,{children:`Same task copy, arrangement, and Edit knowledge — without soft wash, CTA pulse, or tooltip.`}),(0,p.jsx)(A,{children:(0,p.jsxs)(M,{children:[(0,p.jsxs)(N,{children:[(0,p.jsx)(P,{children:u.badge}),(0,p.jsx)(F,{children:u.title})]}),(0,p.jsxs)(I,{children:[(0,p.jsx)(L,{href:u.launchpadHref,$primary:!0,children:`See launchpad`}),(0,p.jsx)(L,{href:u.flowHref,children:`See full flow`})]})]})})]}),(0,p.jsxs)(D,{children:[(0,p.jsx)(O,{children:`Attention treatments`}),(0,p.jsx)(k,{children:`Explorations that highlight unfinished essentials after the sample ticket.`}),(0,p.jsx)(A,{children:l.map(e=>(0,p.jsxs)(j,{children:[(0,p.jsx)(S,{kind:e.thumb}),(0,p.jsxs)(N,{children:[(0,p.jsx)(P,{children:e.badge}),(0,p.jsx)(F,{children:e.title})]}),(0,p.jsxs)(I,{children:[(0,p.jsx)(L,{href:e.launchpadHref,$primary:!0,children:`See only launchpad enhancement`}),(0,p.jsx)(L,{href:e.flowHref,children:`See full flow`})]})]},e.id))})]})]})]})}(0,f.createRoot)(document.getElementById(`root`)).render((0,p.jsxs)(d.StrictMode,{children:[(0,p.jsx)(R,{}),(0,p.jsx)(c,{})]}));