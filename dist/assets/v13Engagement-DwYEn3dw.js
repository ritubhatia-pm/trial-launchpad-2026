import{a as e,d as t,i as n,l as r,n as i,r as a,t as o}from"./jsx-runtime-DnFORT_7.js";import{t as s}from"./src-CNyK9DRa.js";import{t as c}from"./PrototypeToolsGate-NmcJrFyJ.js";/* empty css             */import{n as l,t as u}from"./variants-D4hPwdDx.js";var d=t(r(),1),f=s(),p=o(),m=i`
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

  ${({$breathe:e})=>e&&n`
      animation: ${h} 2.2s ease-in-out infinite;
      border-color: rgba(105, 140, 211, 0.45);
    `}

  ${({$staticFocus:e})=>e&&n`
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

  ${({$breathe:e})=>e&&n`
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
`,S=e.div`
  position: absolute;
  left: 14%;
  bottom: 42%;
  z-index: 3;
  max-width: 54%;
  padding: 5px 7px;
  border-radius: 6px;
  font-size: 7px;
  font-weight: 600;
  line-height: 1.25;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.12);

  ${({$dark:e})=>e?`
    background: #2f3941;
    color: #fff;
  `:`
    background: #fff;
    color: #2f3941;
    border: 1px solid #d8dcde;
  `}

  ${({$compact:e})=>e&&`
    padding: 3px 5px;
    font-size: 6px;
  `}
`;function C({kind:e}){let t=e===`cta-breathe`||e===`cta-mask`||String(e).startsWith(`tip-`),n=e===`card-breathe`,r=e===`cta-breathe`||e===`card-breathe`||String(e).startsWith(`tip-`),i=e===`cta-mask`,a=e===`cta-mask`||e===`card-breathe`,o=String(e).startsWith(`tip-`)||e===`cta-breathe`;return(0,p.jsxs)(_,{"aria-hidden":`true`,children:[a?(0,p.jsx)(x,{}):null,(0,p.jsxs)(v,{$staticFocus:t,$breathe:n,children:[i?(0,p.jsx)(b,{}):null,o?(0,p.jsx)(S,{$dark:e===`tip-dark`,$compact:e===`tip-compact`,children:e===`tip-body`?`Ask a customer question…`:`Next up`}):null,(0,p.jsx)(y,{$breathe:r})]})]})}var w=a`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: auto !important;
    overflow: auto !important;
    overflow-x: hidden !important;
    background: #f8f9f9;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
`,T=e.main`
  position: relative;
  z-index: 0;
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 24px 72px;
`,E=e.h1`
  margin: 0 0 8px;
  font-size: 26px;
  line-height: 1.25;
  color: #2f3941;
`,D=e.p`
  margin: 0 0 28px;
  color: #68737d;
  font-size: 15px;
  line-height: 1.5;
`,O=e.section`
  margin-bottom: 36px;
`,k=e.h2`
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 600;
  color: #2f3941;
`,A=e.p`
  margin: 0 0 14px;
  color: #68737d;
  font-size: 13px;
  line-height: 1.45;
`,j=e.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`,M=e.div`
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  padding: 14px;
  display: flex;
  flex-direction: column;
`,N=e(M)`
  grid-column: 1 / -1;
  max-width: 420px;
`,P=e.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
`,F=e.span`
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
`,I=e.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #2f3941;
  line-height: 1.3;
`,L=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
`,R=e.a`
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
`;function z(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(w,{}),(0,p.jsxs)(T,{children:[(0,p.jsx)(E,{children:`Engagement options`}),(0,p.jsx)(D,{children:`Latest Launchpad content, plus a few ways to draw attention to unfinished essentials.`}),(0,p.jsxs)(O,{children:[(0,p.jsx)(k,{children:`Content baseline`}),(0,p.jsx)(A,{children:`Same task copy, arrangement, and Edit knowledge — without soft wash, CTA pulse, or tooltip.`}),(0,p.jsx)(j,{children:(0,p.jsxs)(N,{children:[(0,p.jsxs)(P,{children:[(0,p.jsx)(F,{children:u.badge}),(0,p.jsx)(I,{children:u.title})]}),(0,p.jsxs)(L,{children:[(0,p.jsx)(R,{href:u.launchpadHref,$primary:!0,children:`See launchpad`}),(0,p.jsx)(R,{href:u.flowHref,children:`See full flow`})]})]})})]}),(0,p.jsxs)(O,{children:[(0,p.jsx)(k,{children:`A1 · Tip + pulse`}),(0,p.jsx)(A,{children:`Chosen direction: Flora dark titled tip + CTA pulse — pulse after 1s, tip after pulse, then both auto-dismiss (~8s) or on outside click / CTA. No soft wash.`}),(0,p.jsx)(j,{children:l.filter(e=>e.id.startsWith(`a1`)).map(e=>(0,p.jsxs)(M,{children:[(0,p.jsx)(C,{kind:e.thumb}),(0,p.jsxs)(P,{children:[(0,p.jsx)(F,{children:e.badge}),(0,p.jsx)(I,{children:e.title})]}),(0,p.jsxs)(L,{children:[(0,p.jsx)(R,{href:e.launchpadHref,$primary:!0,children:`See only launchpad enhancement`}),(0,p.jsx)(R,{href:e.flowHref,children:`See full flow`})]})]},e.id))})]}),(0,p.jsxs)(O,{children:[(0,p.jsx)(k,{children:`Other attention treatments`}),(0,p.jsx)(A,{children:`Mask and card-breathe explorations (separate from the tip series).`}),(0,p.jsx)(j,{children:l.filter(e=>!e.id.startsWith(`a1`)).map(e=>(0,p.jsxs)(M,{children:[(0,p.jsx)(C,{kind:e.thumb}),(0,p.jsxs)(P,{children:[(0,p.jsx)(F,{children:e.badge}),(0,p.jsx)(I,{children:e.title})]}),(0,p.jsxs)(L,{children:[(0,p.jsx)(R,{href:e.launchpadHref,$primary:!0,children:`See only launchpad enhancement`}),(0,p.jsx)(R,{href:e.flowHref,children:`See full flow`})]})]},e.id))})]})]})]})}(0,f.createRoot)(document.getElementById(`root`)).render((0,p.jsxs)(d.StrictMode,{children:[(0,p.jsx)(z,{}),(0,p.jsx)(c,{})]}));