import{A as e,C as t,D as n,O as r,S as i,a,v as o,w as s,x as c,y as l}from"./StyledButton-DxG7bmeN.js";import{i as u,t as d}from"./PrototypeToolsGate-TZPBTsuD.js";import{t as f}from"./ThemeProvider-xYsijWip.js";import{$ as p,I as m,L as h,Z as g,_ as ee,at as _,b as v,c as y,ct as b,g as x,it as S,l as C,lt as w,m as te,nt as T,o as ne,ot as E,p as re,r as D,rt as ie,s as O,st as k,t as A,u as ae,ut as j,v as oe,x as M,y as se,z as ce}from"./LaunchpadMainContent-BggdCSsD.js";import{t as N}from"./TrialWelcome-C6Oo99Ss.js";import{o as le}from"./prototypeCatalog-DzbCuSpF.js";import{a as P,i as ue,n as de,o as fe,r as pe,s as F,t as me}from"./v2-launchpad-illustration-BCBFY068.js";import{t as he}from"./v5-idle-visual-DkYGowGR.js";import{t as I}from"./v5-copilot-visual-hQyFJQPD.js";import{n as ge,t as L}from"./v6-ai-glow-open-BvWGDslq.js";var R=u(),z=e(r(),1),_e=e(n(),1),B=a(),V=l,H={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},ve=V.white,ye=V.white;V.white,V.white;var U=`cubic-bezier(0.16, 1, 0.3, 1)`,be=`cubic-bezier(0.33, 0, 0.2, 1)`,W=360,xe=720,Se=1e3,Ce=216,we=392,Te=`100%`,Ee=i`
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
    opacity: 1 !important;
  }
`;c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var De=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Oe=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ke=560,Ae=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,je=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Me=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Ne=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Pe=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Fe=s.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${V.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,Ie=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Le=s.section`
  margin-bottom: 40px;
`,Re=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ze=s(p)`
  width: 18px;
  height: 18px;
  color: ${H.accent};
  flex-shrink: 0;
`,Be=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Ve=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${H.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  /* Cursor-following purple glow, revealed on hover (defaults to pill center). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(141, 89, 177, 0.32),
      rgba(169, 192, 240, 0.16) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  &:hover {
    background: rgba(100, 104, 100, 0.14);
  }

  &:hover::before {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;function He(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Ue({children:e}){let t=He();return(0,B.jsx)(Ve,{type:`button`,onMouseMove:t,children:e})}var We=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${H.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function Ge({children:e,icon:t,...n}){let r=He();return(0,B.jsxs)(Ve,{type:`button`,onMouseMove:r,...n,children:[t&&(0,B.jsx)(We,{children:(0,B.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ke=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${V.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(255, 255, 255, 0.32),
      rgba(169, 192, 240, 0.22) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;function qe({children:e,icon:t,...n}){return(0,B.jsxs)(Ke,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,B.jsx)(t,{"aria-hidden":`true`}),e]})}var Je=s.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`,Ye=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Xe=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Ze=s.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Qe=s.div`
  height: 100%;
  background: ${H.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,$e=s(j)`
  && {
    margin: 0;
    color: ${H.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,et=s.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${V.white};
  border-radius: 16px;
  /* Allow AI glow blobs to extend past the left card edge. */
  overflow: visible;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,tt=s.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${H.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${V.white};
  /* Glow sits at the left edge; don't clip horizontally. */
  overflow-x: visible;
  overflow-y: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${H.cardBorder};
    border-bottom: none;
  }
`,nt=s.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
`,rt=s.div`
  position: absolute;
  left: 0;
  width: ${Te};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?ye:ve};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${W}ms ${U},
    height ${W}ms ${U};

  ${({$wiping:e})=>e&&t`
      animation: ${De} ${xe}ms ${be} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,it=s.div`
  display: flex;
  flex-direction: column;
  gap: ${({$open:e})=>e?`32px`:`0`};
  position: relative;
  overflow: visible;
  padding: ${({$open:e})=>e?`24px 20px 32px`:`20px`};
  min-height: ${({$open:e})=>`auto`};
  box-sizing: border-box;
  justify-content: ${({$open:e})=>e?`flex-start`:`center`};
  border-bottom: 1px solid
    ${({$open:e})=>e?H.inputBorder:H.cardBorder};
  background: transparent;

  /* Row fill sits below card-level AI glow overlay. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${V.white};
    z-index: 0;
    pointer-events: none;
  }

  & > * {
    position: relative;
    z-index: 2;
  }

  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    padding: 16px;
    min-height: auto;
  }
`,at=s.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${Ce}px;
  height: ${Ce}px;
  pointer-events: none;
  z-index: 1;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,ot=s.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${H.linkFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    color: #305aa8;
  }
`,st=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${Oe} ${W}ms ${U} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ct=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${W}ms ${U};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,lt=s.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
`,ut=s.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${Oe} ${W}ms ${U} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,dt=s.span`
  display: inline-flex;
  transition: transform ${W}ms ${U};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ft=s.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,pt=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,mt=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 20px;
    height: 20px;
    color: ${({$done:e})=>e?H.successFg:V.grey[600]};
  }

  ${({$done:e})=>e&&t`
      animation: ${Pe} 0.32s ${U} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,ht=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  margin-left: auto;
  flex-shrink: 0;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${V.grey[600]};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,gt=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,_t=s(gt)`
  height: 40px;
  padding: 10px 16px;
  background: ${H.emphasis};
  color: ${V.white};
`,vt=s(gt)`
  background: transparent;
  color: ${H.emphasis};
`,yt=s.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${V.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${H.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,bt=s.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,xt=s.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
  white-space: nowrap;
`,St=s.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${H.eyebrowFg};
  white-space: nowrap;
`,Ct=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,wt=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,Tt=s.div`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 10000;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: min(360px, calc(100vw - 48px));
  padding: 16px 40px 16px 12px;
  border: 1px solid #dcdcda;
  border-radius: 16px;
  background: ${V.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?t`
          ${wt} 0.22s ease-in both
        `:t`
          ${Ct} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Et=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${H.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Dt=s.div`
  flex: 1 1 0;
  min-width: 0;
`,Ot=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${H.successFg};
`,kt=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
`,At=s.button`
  position: absolute;
  top: 7px;
  right: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${V.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,jt=3200,Mt=220;function Nt({onDismiss:e}){let[t,n]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),jt);return()=>window.clearTimeout(e)},[]),(0,z.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Mt);return()=>window.clearTimeout(n)},[t,e]),(0,B.jsxs)(Tt,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,B.jsx)(Et,{"aria-hidden":`true`,children:(0,B.jsx)(m,{})}),(0,B.jsxs)(Dt,{children:[(0,B.jsx)(Ot,{children:`Copied email to clipboard`}),(0,B.jsx)(kt,{children:`Send an email to see how your support is shaping up`})]}),(0,B.jsx)(At,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,B.jsx)(ce,{})})]})}var Pt={primary:_t,basic:vt};function Ft(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,B.jsx)(qe,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,B.jsx)(Ge,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,B.jsxs)(yt,{type:`button`,onClick:e.onClick,...t,children:[(0,B.jsx)(de,{"aria-hidden":`true`}),(0,B.jsxs)(bt,{children:[(0,B.jsx)(xt,{children:e.label}),(0,B.jsx)(St,{children:e.sublabel})]})]},e.label);let n=Pt[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,B.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,B.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,B.jsx)(i,{"aria-hidden":`true`})]},e.label)}function It(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,B.jsxs)(Lt,{children:[t&&(0,B.jsxs)(Rt,{children:[(0,B.jsx)(zt,{children:`For admins like you`}),Ft(t)]}),n&&(0,B.jsxs)(Rt,{children:[(0,B.jsx)(zt,{children:`For your team`}),Ft(n)]})]})}var G=(0,z.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,B.jsxs)(pt,{"data-accordion-chrome":!0,$open:t,children:[t?(0,B.jsx)(b,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,B.jsx)(w,{style:{margin:0,color:H.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,B.jsx)(j,{style:{margin:0,color:H.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,B.jsxs)(it,{ref:d,"data-v6-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,B.jsxs)(ft,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,B.jsx)(mt,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>p(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,B.jsx)(h,{"aria-hidden":`true`}):(0,B.jsx)(pe,{"aria-hidden":`true`})}),m,(0,B.jsx)(ht,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,B.jsx)(dt,{$open:t,"aria-hidden":`true`,children:(0,B.jsx)(T,{})})})]}),(0,B.jsx)(ct,{$open:t,children:(0,B.jsxs)(lt,{children:[t&&s.length>0&&(0,B.jsx)(ut,{children:c===`copilot-columns`?It(s):s.map(e=>Ft(e))}),t&&(0,B.jsx)(st,{children:(0,B.jsx)(ot,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),Lt=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Rt=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,zt=s.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
`,Bt=s.div`
  position: relative;
  flex: 0 0 ${we}px;
  width: ${we}px;
  min-width: ${we}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border: 1px solid ${H.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${H.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Vt=s.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${ke}ms ${U}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ht=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Ut=s.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?t`${e} ${W}ms ${U} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Wt(e,t){return e&&t?H.green100:H.blue200}var Gt=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Kt={"ai-agent":y,knowledge:ae,copilot:I,default:me},qt={"ai-agent":O,knowledge:C,copilot:`Copilot knowledge illustration`},K=`support@joescoffee.zendesk.com`;function Jt(e){return e?[{label:`Ask AI agent customer questions`,icon:F,variant:`primary`}]:[{label:`Create an AI agent`,icon:F,variant:`primary`}]}function Yt(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function q(e,t=!1){return e.id===`ai-agent`?Yt(t):e.description}var J=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:F,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:fe,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:p,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:g,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:P,variant:`primary`},{label:`Share support email`,sublabel:K,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:ue,variant:`primary`}]}],Xt=J.length;function Zt(e){return e?J.findIndex(t=>t.id===e):-1}function Qt(e){return e===`knowledge`}function $t(e){return e===`copilot`}var Y=`idle`;function en(e,t){return e&&t?t:Y}function tn(e){return e===Y?he:Kt[e]||Kt.default}function nn(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v6-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function rn({aiGlowOpen:e,openRowDone:t}){return e?(0,B.jsx)(at,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,B.jsx)(`img`,{src:t?ge:L,alt:``})}):null}function an({taskId:e,active:t,done:n}){let r=en(t,e),i=(0,z.useRef)(r),a=(0,z.useRef)(!0),[o,s]=(0,z.useState)(!1),[c,l]=(0,z.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,z.useEffect)(()=>{s(!0)},[]),(0,z.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Zt(e===Y?null:e),n=Zt(r===Y?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Y});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},W);return()=>window.clearTimeout(s)},[r]);let u=Wt(t,n),d=c.incomingVisualKey??r,f=d===Y,p=Qt(d),m=$t(d),h=c.direction>0?Ae:je,g=c.direction>0?Me:Ne;return(0,B.jsxs)(Bt,{"aria-hidden":`true`,children:[(0,B.jsx)(Vt,{$color:u,$animate:o}),(0,B.jsxs)(Ht,{children:[c.outgoingVisualKey&&(0,B.jsx)(Ut,{$layered:!0,$idleVisual:c.outgoingVisualKey===Y,$copilotVisual:$t(c.outgoingVisualKey),$knowledgeVisual:Qt(c.outgoingVisualKey),$animation:g,src:tn(c.outgoingVisualKey),alt:``}),d&&(0,B.jsx)(Ut,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:tn(d),alt:f?``:qt[d]??``})]})]})}function on(){let e=J[0];return(0,B.jsx)(G,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:q(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function sn({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,z.useRef)(e).current,a=r&&!i,[o,s]=(0,z.useState)(()=>r?null:J[0].id),[c,l]=(0,z.useState)({}),[u,d]=(0,z.useState)(null),[f,p]=(0,z.useState)(null),[m,h]=(0,z.useState)(!1),g=(0,z.useRef)(c),_=(0,z.useRef)(0),y=(0,z.useRef)(null),[S,C]=(0,z.useState)(null),[T,ne]=(0,z.useState)(null),E=(0,z.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),D=(0,z.useCallback)(()=>{let e=y.current,{openRowGradient:t,aiGlowOpen:n}=nn(e,o);C(t),ne(n)},[o]);(0,z.useEffect)(()=>{g.current=c},[c]),(0,z.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,z.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),xe);return()=>window.clearTimeout(e)},[u]),(0,z.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let ie=o?E(o):!1,O=e=>{s(t=>t===e?null:e)},k=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=J.findIndex(t=>t.id===e),r=[...J.slice(n+1),...J.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},Se)},A=J.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),ae=A===Xt,[j,M]=(0,z.useState)(!1),[ce,N]=(0,z.useState)(!1),[le,P]=(0,z.useState)(!1),ue=(0,z.useRef)(!1);(0,z.useEffect)(()=>{ae&&!ue.current&&(ue.current=!0,M(!0))},[ae]);let de=(0,z.useCallback)(()=>{M(!1),N(!0)},[]),fe=(0,z.useCallback)(()=>{M(!1),P(!0)},[]),pe=(0,z.useCallback)(()=>{N(!1),M(!0)},[]),F=(0,z.useCallback)(()=>{N(!1),P(!0)},[]);(0,z.useLayoutEffect)(()=>{D();let e=y.current;if(!e)return;let t=o?e.querySelector(`[data-v6-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(D);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,D),()=>{n.disconnect(),window.removeEventListener(`resize`,D)}},[o,D,i,t,u,c]);let me=(0,z.useCallback)(async()=>{try{await navigator.clipboard.writeText(K)}catch{let e=document.createElement(`textarea`);e.value=K,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),he=(0,z.useCallback)(()=>h(!1),[]),I=(e,t=!1)=>(e.id===`ai-agent`?Jt(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:me}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),ge=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,B.jsx)(G,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:q(e,!1),actions:I(e,!1),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id);if(s&&i)return(0,B.jsx)(G,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:q(e,!0),actions:I(e,!0),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?E(`ai-agent`):!!c[e.id];return(0,B.jsx)(G,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:q(e,d),actions:I(e,d),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id)},L=a&&o===`ai-agent`,R=L?`ai-agent`:o,V=L||!a&&!!o,ve=L?!1:R?E(R):!1;return le?(0,B.jsx)(Ln,{}):(0,B.jsxs)(Fe,{"aria-label":`Launchpad`,children:[(0,B.jsx)(Ee,{}),(0,B.jsx)(dn,{}),(0,B.jsx)(fn,{}),(0,B.jsxs)(`section`,{children:[(0,B.jsxs)(Je,{children:[(0,B.jsxs)(Ye,{children:[(0,B.jsx)(b,{tag:`h2`,style:{margin:0,color:H.defaultFg},children:`Set up your trial essentials`}),(0,B.jsx)(w,{style:{margin:0,color:H.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,B.jsxs)(Xe,{children:[(0,B.jsxs)($e,{children:[A,` of `,Xt,` completed`]}),(0,B.jsx)(Ze,{children:(0,B.jsx)(Qe,{style:{width:`${A/Xt*100}%`}})})]})]}),(0,B.jsxs)(et,{children:[(0,B.jsxs)(tt,{ref:y,children:[(0,B.jsx)(rn,{aiGlowOpen:T,openRowDone:ie}),S&&u===o&&(0,B.jsx)(rt,{$top:S.top,$height:S.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,B.jsx)(nt,{"data-v6-accordion":!0,children:J.map(e=>ge(e))})]}),(0,B.jsx)(an,{taskId:R,active:V,done:ve})]})]}),f===`articles`&&(0,B.jsx)(se,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,B.jsx)(re,{onClose:()=>p(null)}),f===`ask-agent`&&(0,B.jsx)(te,{onClose:()=>p(null)}),f===`connect-email`&&(0,B.jsx)(x,{onClose:()=>p(null)}),f===`invite-team`&&(0,B.jsx)(ee,{onClose:()=>p(null)}),j&&!ce&&(0,B.jsx)(v,{onSeePlans:de,onKeepExploring:fe,onClose:()=>M(!1)}),ce&&(0,B.jsx)(oe,{onNotNow:F,onClose:pe}),m&&(0,_e.createPortal)((0,B.jsx)(Nt,{onDismiss:he}),document.body)]})}var cn=()=>Object.fromEntries(J.map(e=>[e.id,!0]));function ln(){let[e,t]=(0,z.useState)(null),[n,r]=(0,z.useState)(cn),[i,a]=(0,z.useState)(null),[o,s]=(0,z.useState)(null),[c,l]=(0,z.useState)(!1),u=(0,z.useRef)(null),[d,f]=(0,z.useState)(null),[p,m]=(0,z.useState)(null),h=(0,z.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=nn(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,z.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),xe);return()=>window.clearTimeout(e)},[i]),(0,z.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v6-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,z.useCallback)(async()=>{try{await navigator.clipboard.writeText(K)}catch{let e=document.createElement(`textarea`);e.value=K,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,z.useCallback)(()=>l(!1),[]),S=(e,t=!1)=>(e.id===`ai-agent`?Jt(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Ee,{}),(0,B.jsxs)(et,{children:[(0,B.jsxs)(tt,{ref:u,children:[(0,B.jsx)(rn,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,B.jsx)(rt,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,B.jsx)(nt,{"data-v6-accordion":!0,children:J.map(t=>{let r=!!n[t.id];return(0,B.jsx)(G,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:q(t,r),actions:S(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,B.jsx)(an,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,B.jsx)(se,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,B.jsx)(re,{onClose:()=>s(null)}),o===`ask-agent`&&(0,B.jsx)(te,{onClose:()=>s(null)}),o===`connect-email`&&(0,B.jsx)(x,{onClose:()=>s(null)}),o===`invite-team`&&(0,B.jsx)(ee,{onClose:()=>s(null)}),c&&(0,_e.createPortal)((0,B.jsx)(Nt,{onDismiss:b}),document.body)]})}var un=Fe;function dn(){return(0,B.jsxs)(Ie,{children:[(0,B.jsx)(j,{style:{margin:0,color:H.eyebrowFg},children:`Launchpad`}),(0,B.jsx)(k,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:H.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function fn(){return(0,B.jsxs)(Le,{children:[(0,B.jsxs)(Re,{children:[(0,B.jsx)(b,{style:{margin:0,color:H.defaultFg},children:`Get help from admin copilot`}),(0,B.jsx)(ze,{"aria-hidden":`true`})]}),(0,B.jsx)(Be,{children:Gt.map(e=>(0,B.jsx)(Ue,{children:e},e))})]})}var X=l,Z={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},pn=1800,mn=110,hn=`cubic-bezier(0.16, 1, 0.3, 1)`,gn=392,_n=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Q=s.section`
  animation: ${_n} 0.55s ${hn} both;
  animation-delay: ${({$index:e=0})=>e*mn}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,vn=s.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,yn=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,bn=s.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${X.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,xn=s.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Sn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Cn=s.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,wn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Tn=s.div`
  display: flex;
  border-bottom: 1px solid ${Z.cardBorder};
`,En=s.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$active:e})=>e?Z.linkFg:Z.emphasis};
  cursor: pointer;
  border-bottom: 3px solid ${({$active:e})=>e?Z.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${Z.defaultFg};
  }
`,Dn=s.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${X.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,On=s.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Z.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${X.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Z.cardBorder};
    border-bottom: none;
  }
`,kn=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Z.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,An=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,jn=s(j)`
  && {
    margin: 0;
    color: ${Z.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Mn=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${X.grey[600]};
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`,Nn=s.div`
  flex: 0 0 ${gn}px;
  width: ${gn}px;
  min-width: ${gn}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${Z.green100};
  border: 1px solid ${Z.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  img {
    display: block;
    max-height: 100%;
    max-width: 200px;
    width: auto;
    height: auto;
    object-fit: contain;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${Z.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,$=[`{More stuff}`,`Trial essentials`];$[0];var Pn=$[1],Fn=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function In(){let[e,t]=(0,z.useState)($[0]);return(0,B.jsxs)(un,{"aria-label":`Launchpad`,children:[(0,B.jsx)(Q,{$index:0,children:(0,B.jsx)(dn,{})}),(0,B.jsxs)(vn,{children:[(0,B.jsx)(Q,{$index:1,children:(0,B.jsx)(fn,{})}),(0,B.jsx)(Q,{$index:2,children:(0,B.jsxs)(yn,{children:[(0,B.jsx)(b,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Team performance`}),(0,B.jsxs)(bn,{children:[(0,B.jsx)(xn,{children:(0,B.jsx)(ne,{"aria-hidden":`true`})}),(0,B.jsxs)(Sn,{children:[(0,B.jsx)(w,{isBold:!0,style:{margin:0,color:Z.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,B.jsx)(w,{style:{margin:0,color:Z.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,B.jsx)(Q,{$index:3,children:(0,B.jsxs)(yn,{children:[(0,B.jsx)(Cn,{children:(0,B.jsxs)(wn,{children:[(0,B.jsx)(b,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Keep exploring`}),(0,B.jsx)(j,{style:{margin:0,color:Z.descFg},children:`Get the most out of your x-day trial`})]})}),(0,B.jsx)(Tn,{role:`tablist`,children:$.map(n=>(0,B.jsx)(En,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Pn?(0,B.jsx)(ln,{}):(0,B.jsxs)(Dn,{children:[(0,B.jsx)(On,{children:Fn.map(e=>(0,B.jsxs)(kn,{children:[(0,B.jsxs)(An,{children:[(0,B.jsx)(w,{style:{margin:0,color:Z.defaultFg},children:e.title}),(0,B.jsx)(jn,{children:e.subtitle})]}),(0,B.jsx)(Mn,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,B.jsx)(T,{"aria-hidden":`true`})})]},e.id))}),(0,B.jsx)(Nn,{"aria-hidden":`true`,children:(0,B.jsx)(`img`,{src:me,alt:``})})]})]})})]})]})}function Ln(){let[e,t]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),pn);return()=>window.clearTimeout(e)},[]),e?(0,B.jsx)(In,{}):(0,B.jsx)(D,{})}var Rn={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function zn(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Bn=i`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Vn=s.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,Hn=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Un=s.div`
  display: flex;
`,Wn=s.main`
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
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;function Gn(){let[e,t]=(0,z.useState)(0),[n,r]=(0,z.useState)(`admin-center`),[i,a]=(0,z.useState)(!1),[o,s]=le(`welcome`),[c,l]=(0,z.useState)(0),[u,d]=(0,z.useState)(!1),[p,m]=(0,z.useState)(0),[h,g]=(0,z.useState)(null),[ee,v]=(0,z.useState)(!0),[y,b]=(0,z.useState)(!1),x=(0,z.useRef)(null),C=(0,z.useRef)(null),w=e=>{r(e),t(0),a(!1)},te=()=>{d(!1),s(`launchpad`),l(e=>e+1)},T=()=>{s(`launchpad`),d(!0)},ne=()=>{d(!1)},re=()=>{m(e=>e+1),v(!1),b(!0)};(0,z.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=C.current;if(!e||!t||zn()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),d(!1)},[y]);let D=(0,z.useCallback)(()=>{g(null),v(!0)},[]);return(0,B.jsxs)(f,{theme:Rn,children:[(0,B.jsx)(Bn,{}),(0,B.jsxs)(Vn,{children:[(0,B.jsx)(E,{currentProduct:n,onProductChange:w}),(0,B.jsxs)(Hn,{children:[(0,B.jsxs)(Un,{children:[(0,B.jsx)(ie,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,B.jsx)(S,{}),n===`ai-agents`&&i&&(0,B.jsx)(_,{})]}),(0,B.jsx)(Wn,{children:(()=>{switch(o){case`welcome`:return(0,B.jsx)(N,{onComplete:T,onSkip:te},c);case`post-trial`:return(0,B.jsx)(Ln,{},c);default:return(0,B.jsx)(sn,{dropInKey:p,topSectionReady:ee,firstSlotRef:C,welcomeActive:u},c)}})()})]}),u&&(0,B.jsx)(M,{onClose:ne,onComplete:re,cardRef:x,doneCard:on,doneWidth:732}),h&&(0,B.jsx)(A,{source:h.source,target:h.target,onDone:D,children:(0,B.jsx)(on,{})})]})]})}(0,R.createRoot)(document.getElementById(`root`)).render((0,B.jsxs)(z.StrictMode,{children:[(0,B.jsx)(Gn,{}),(0,B.jsx)(d,{})]}));