import{A as e,C as t,D as n,O as r,S as i,a,v as o,w as s,x as c,y as l}from"./StyledButton-DxG7bmeN.js";import{i as u,t as d}from"./PrototypeToolsGate-TZPBTsuD.js";import{t as f}from"./ThemeProvider-xYsijWip.js";import{$ as p,I as m,L as h,Z as g,_ as ee,at as _,b as v,c as y,ct as b,g as x,it as S,l as C,lt as w,m as T,nt as E,o as D,ot as O,p as k,r as A,rt as j,s as M,st as te,t as N,u as ne,ut as P,v as re,x as ie,y as ae,z as oe}from"./LaunchpadMainContent-BggdCSsD.js";import{t as se}from"./TrialWelcome-C6Oo99Ss.js";import{o as ce}from"./prototypeCatalog-DzbCuSpF.js";import{a as le,i as ue,n as de,o as fe,r as pe,s as F,t as me}from"./v2-launchpad-illustration-BCBFY068.js";import{t as I}from"./v5-idle-visual-DkYGowGR.js";import{t as L}from"./v5-copilot-visual-hQyFJQPD.js";var he=u(),R=e(r(),1),ge=e(n(),1),z=a(),B=l,V={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},_e=B.white,ve=B.white,ye=B.white,be=B.white,H=`cubic-bezier(0.16, 1, 0.3, 1)`,xe=`cubic-bezier(0.33, 0, 0.2, 1)`,U=360,W=720,Se=1e3,Ce=392,we=`100%`,Te=i`
  [data-v5-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v5-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v5-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v5-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v5-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v5-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v5-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v5-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v5-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v5-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
    opacity: 1 !important;
  }
`,Ee=c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,De=c`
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
  background: ${B.white};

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
  color: ${V.accent};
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
  color: ${V.emphasis};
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
`;function He(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Ue({children:e}){let t=He();return(0,z.jsx)(Ve,{type:`button`,onMouseMove:t,children:e})}var We=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${V.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function Ge({children:e,icon:t,...n}){let r=He();return(0,z.jsxs)(Ve,{type:`button`,onMouseMove:r,...n,children:[t&&(0,z.jsx)(We,{children:(0,z.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ke=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${B.white};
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
`;function qe({children:e,icon:t,...n}){return(0,z.jsxs)(Ke,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,z.jsx)(t,{"aria-hidden":`true`}),e]})}var Je=s.div`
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
  background: ${V.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,$e=s(P)`
  && {
    margin: 0;
    color: ${V.descFg};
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
  background: ${B.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,tt=s.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${V.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${B.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${V.cardBorder};
    border-bottom: none;
  }
`,nt=s.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  z-index: 1;
`,rt=s.div`
  position: absolute;
  left: 0;
  width: ${we};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?ve:_e};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${U}ms ${H},
    height ${U}ms ${H};

  ${({$wiping:e})=>e&&t`
      animation: ${De} ${W}ms ${xe} forwards;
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
  overflow: hidden;
  padding: ${({$open:e})=>e?`24px 20px 40px`:`20px`};
  min-height: ${({$open:e})=>e?`auto`:`80px`};
  box-sizing: border-box;
  justify-content: ${({$open:e})=>e?`flex-start`:`center`};
  border-bottom: 1px solid
    ${({$open:e})=>e?V.inputBorder:V.cardBorder};
  background: ${B.white};

  /* Done — solid green tint (closed-done + wipe-in animation). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: ${({$open:e,$wiping:t})=>e||t?be:ye};
    clip-path: inset(0 0 0 100%);
    opacity: ${({$done:e,$wiping:t,$open:n})=>t||e&&!n?1:0};
    pointer-events: none;
  }

  ${({$wiping:e})=>e&&t`
      &::before {
        animation: ${Ee} ${W}ms ${xe} forwards;
      }
    `}

  ${({$done:e,$wiping:n,$open:r})=>e&&!n&&!r&&t`
      &::before {
        clip-path: inset(0 0 0 0);
      }
    `}

  & > * {
    position: relative;
    z-index: 2;
  }

  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }

  ${({$open:e})=>e&&t`
      z-index: 1;
    `}

  @media (max-width: 480px) {
    padding: 16px;
    min-height: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none !important;
    }

    &::before {
      clip-path: inset(0 0 0 0);
    }
  }
`,at=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ot=s.div`
  overflow: hidden;
  min-height: 0;
`,st=s.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${Oe} ${U}ms ${H} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ct=s.span`
  display: inline-flex;
  transition: transform ${U}ms ${H};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,lt=s.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,ut=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,dt=s.span`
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
    color: ${({$done:e})=>e?V.successFg:B.grey[600]};
  }

  ${({$done:e})=>e&&t`
      animation: ${Pe} 0.32s ${H} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,ft=s.span`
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
  color: ${B.grey[600]};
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
`,pt=s.button`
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
`,mt=s(pt)`
  height: 40px;
  padding: 10px 16px;
  background: ${V.emphasis};
  color: ${B.white};
`,ht=s(pt)`
  background: transparent;
  color: ${V.emphasis};
`,gt=s.button`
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
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${V.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,_t=s.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,vt=s.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${V.emphasis};
  white-space: nowrap;
`,yt=s.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${V.eyebrowFg};
  white-space: nowrap;
`,bt=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,xt=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,St=s.div`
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
  background: ${B.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?t`
          ${xt} 0.22s ease-in both
        `:t`
          ${bt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ct=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${V.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,wt=s.div`
  flex: 1 1 0;
  min-width: 0;
`,Tt=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${V.successFg};
`,Et=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${V.emphasis};
`,Dt=s.button`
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
  color: ${B.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,Ot=3200,kt=220;function At({onDismiss:e}){let[t,n]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Ot);return()=>window.clearTimeout(e)},[]),(0,R.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,kt);return()=>window.clearTimeout(n)},[t,e]),(0,z.jsxs)(St,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,z.jsx)(Ct,{"aria-hidden":`true`,children:(0,z.jsx)(m,{})}),(0,z.jsxs)(wt,{children:[(0,z.jsx)(Tt,{children:`Copied email to clipboard`}),(0,z.jsx)(Et,{children:`Send an email to see how your support is shaping up`})]}),(0,z.jsx)(Dt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,z.jsx)(oe,{})})]})}var jt={primary:mt,basic:ht};function Mt(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,z.jsx)(qe,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,z.jsx)(Ge,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,z.jsxs)(gt,{type:`button`,onClick:e.onClick,...t,children:[(0,z.jsx)(de,{"aria-hidden":`true`}),(0,z.jsxs)(_t,{children:[(0,z.jsx)(vt,{children:e.label}),(0,z.jsx)(yt,{children:e.sublabel})]})]},e.label);let n=jt[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,z.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,z.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,z.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Nt(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,z.jsxs)(Pt,{children:[t&&(0,z.jsxs)(Ft,{children:[(0,z.jsx)(It,{children:`For admins like you`}),Mt(t)]}),n&&(0,z.jsxs)(Ft,{children:[(0,z.jsx)(It,{children:`For your team`}),Mt(n)]})]})}var G=(0,R.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,z.jsxs)(ut,{"data-accordion-chrome":!0,$open:t,children:[t?(0,z.jsx)(b,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,z.jsx)(w,{style:{margin:0,color:V.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,z.jsx)(P,{style:{margin:0,color:V.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,z.jsxs)(it,{ref:d,"data-v5-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,z.jsxs)(lt,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,z.jsx)(dt,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>p(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,z.jsx)(h,{"aria-hidden":`true`}):(0,z.jsx)(pe,{"aria-hidden":`true`})}),m,(0,z.jsx)(ft,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,z.jsx)(ct,{$open:t,"aria-hidden":`true`,children:(0,z.jsx)(E,{})})})]}),(0,z.jsx)(at,{$open:t,children:(0,z.jsx)(ot,{children:t&&s.length>0&&(0,z.jsx)(st,{children:c===`copilot-columns`?Nt(s):s.map(e=>Mt(e))})})})]})}),Pt=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Ft=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,It=s.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${V.emphasis};
`,Lt=s.div`
  position: relative;
  flex: 0 0 ${Ce}px;
  width: ${Ce}px;
  min-width: ${Ce}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border: 1px solid ${V.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${V.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Rt=s.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${ke}ms ${H}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,zt=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Bt=s.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?t`${e} ${U}ms ${H} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Vt(e,t){return e&&t?V.green100:V.blue200}var Ht=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ut={"ai-agent":y,knowledge:ne,copilot:L,default:me},Wt={"ai-agent":M,knowledge:C,copilot:`Copilot knowledge illustration`},K=`support@joescoffee.zendesk.com`;function Gt(e){return e?[{label:`Ask AI agent customer questions`,icon:F,variant:`primary`}]:[{label:`Create an AI agent`,icon:F,variant:`primary`}]}function Kt(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function q(e,t=!1){return e.id===`ai-agent`?Kt(t):e.description}var J=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:F,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:fe,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:p,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:g,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:le,variant:`primary`},{label:`Share support email`,sublabel:K,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:ue,variant:`primary`}]}],qt=J.length;function Jt(e){return e?J.findIndex(t=>t.id===e):-1}function Yt(e){return e===`knowledge`}function Xt(e){return e===`copilot`}var Y=`idle`;function Zt(e,t){return e&&t?t:Y}function Qt(e){return e===Y?I:Ut[e]||Ut.default}function $t({taskId:e,active:t,done:n}){let r=Zt(t,e),i=(0,R.useRef)(r),a=(0,R.useRef)(!0),[o,s]=(0,R.useState)(!1),[c,l]=(0,R.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,R.useEffect)(()=>{s(!0)},[]),(0,R.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Jt(e===Y?null:e),n=Jt(r===Y?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Y});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},U);return()=>window.clearTimeout(s)},[r]);let u=Vt(t,n),d=c.incomingVisualKey??r,f=d===Y,p=Yt(d),m=Xt(d),h=c.direction>0?Ae:je,g=c.direction>0?Me:Ne;return(0,z.jsxs)(Lt,{"aria-hidden":`true`,children:[(0,z.jsx)(Rt,{$color:u,$animate:o}),(0,z.jsxs)(zt,{children:[c.outgoingVisualKey&&(0,z.jsx)(Bt,{$layered:!0,$idleVisual:c.outgoingVisualKey===Y,$copilotVisual:Xt(c.outgoingVisualKey),$knowledgeVisual:Yt(c.outgoingVisualKey),$animation:g,src:Qt(c.outgoingVisualKey),alt:``}),d&&(0,z.jsx)(Bt,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:Qt(d),alt:f?``:Wt[d]??``})]})]})}function en(){let e=J[0];return(0,z.jsx)(G,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:q(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function tn({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,R.useRef)(e).current,a=r&&!i,[o,s]=(0,R.useState)(()=>r?null:J[0].id),[c,l]=(0,R.useState)({}),[u,d]=(0,R.useState)(null),[f,p]=(0,R.useState)(null),[m,h]=(0,R.useState)(!1),g=(0,R.useRef)(c),_=(0,R.useRef)(0),y=(0,R.useRef)(null),[S,C]=(0,R.useState)(null),E=(0,R.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),D=(0,R.useCallback)(()=>{let e=y.current;if(!e||!o){C(null);return}let t=e.querySelector(`[data-v5-accordion-item][data-task-id="${o}"]`);if(!t){C(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();C({top:r.top-n.top,height:r.height})},[o]);(0,R.useEffect)(()=>{g.current=c},[c]),(0,R.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,R.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),W);return()=>window.clearTimeout(e)},[u]),(0,R.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let O=e=>{s(t=>t===e?null:e)},A=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=J.findIndex(t=>t.id===e),r=[...J.slice(n+1),...J.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},Se)},j=J.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),M=j===qt,[te,N]=(0,R.useState)(!1),[ne,P]=(0,R.useState)(!1),[ie,oe]=(0,R.useState)(!1),se=(0,R.useRef)(!1);(0,R.useEffect)(()=>{M&&!se.current&&(se.current=!0,N(!0))},[M]);let ce=(0,R.useCallback)(()=>{N(!1),P(!0)},[]),le=(0,R.useCallback)(()=>{N(!1),oe(!0)},[]),ue=(0,R.useCallback)(()=>{P(!1),N(!0)},[]),de=(0,R.useCallback)(()=>{P(!1),oe(!0)},[]);(0,R.useEffect)(()=>{D();let e=y.current;if(!e)return;let t=o?e.querySelector(`[data-v5-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(D);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,D);let r=window.setTimeout(D,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,D),window.clearTimeout(r)}},[o,D,i,t,u]);let fe=(0,R.useCallback)(async()=>{try{await navigator.clipboard.writeText(K)}catch{let e=document.createElement(`textarea`);e.value=K,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),pe=(0,R.useCallback)(()=>h(!1),[]),F=(e,t=!1)=>(e.id===`ai-agent`?Gt(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:fe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),me=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,z.jsx)(G,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:q(e,!1),actions:F(e,!1),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>A(e.id,t)},e.id);if(s&&i)return(0,z.jsx)(G,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:q(e,!0),actions:F(e,!0),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>A(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?E(`ai-agent`):!!c[e.id];return(0,z.jsx)(G,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:q(e,d),actions:F(e,d),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>A(e.id,t)},e.id)},I=a&&o===`ai-agent`,L=I?`ai-agent`:o,he=I||!a&&!!o,B=I?!1:L?E(L):!1;return ie?(0,z.jsx)(Mn,{}):(0,z.jsxs)(Fe,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Te,{}),(0,z.jsx)(on,{}),(0,z.jsx)(sn,{}),(0,z.jsxs)(`section`,{children:[(0,z.jsxs)(Je,{children:[(0,z.jsxs)(Ye,{children:[(0,z.jsx)(b,{tag:`h2`,style:{margin:0,color:V.defaultFg},children:`Set up your trial essentials`}),(0,z.jsx)(w,{style:{margin:0,color:V.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,z.jsxs)(Xe,{children:[(0,z.jsxs)($e,{children:[j,` of `,qt,` completed`]}),(0,z.jsx)(Ze,{children:(0,z.jsx)(Qe,{style:{width:`${j/qt*100}%`}})})]})]}),(0,z.jsxs)(et,{children:[(0,z.jsxs)(tt,{ref:y,children:[S&&u===o&&(0,z.jsx)(rt,{$top:S.top,$height:S.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)(nt,{"data-v5-accordion":!0,children:J.map(e=>me(e))})]}),(0,z.jsx)($t,{taskId:L,active:he,done:B})]})]}),f===`articles`&&(0,z.jsx)(ae,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,z.jsx)(k,{onClose:()=>p(null)}),f===`ask-agent`&&(0,z.jsx)(T,{onClose:()=>p(null)}),f===`connect-email`&&(0,z.jsx)(x,{onClose:()=>p(null)}),f===`invite-team`&&(0,z.jsx)(ee,{onClose:()=>p(null)}),te&&!ne&&(0,z.jsx)(v,{onSeePlans:ce,onKeepExploring:le,onClose:()=>N(!1)}),ne&&(0,z.jsx)(re,{onNotNow:de,onClose:ue}),m&&(0,ge.createPortal)((0,z.jsx)(At,{onDismiss:pe}),document.body)]})}var nn=()=>Object.fromEntries(J.map(e=>[e.id,!0]));function rn(){let[e,t]=(0,R.useState)(null),[n,r]=(0,R.useState)(nn),[i,a]=(0,R.useState)(null),[o,s]=(0,R.useState)(null),[c,l]=(0,R.useState)(!1),u=(0,R.useRef)(null),[d,f]=(0,R.useState)(null),p=(0,R.useCallback)(()=>{let t=u.current;if(!t||!e){f(null);return}let n=t.querySelector(`[data-v5-accordion-item][data-task-id="${e}"]`);if(!n){f(null);return}let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();f({top:i.top-r.top,height:i.height})},[e]);(0,R.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),W);return()=>window.clearTimeout(e)},[i]),(0,R.useEffect)(()=>{p();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v5-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(p);r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,p);let i=window.setTimeout(p,376);return()=>{r.disconnect(),window.removeEventListener(`resize`,p),window.clearTimeout(i)}},[e,p,i]);let m=e=>{t(t=>t===e?null:e)},h=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},g=(0,R.useCallback)(async()=>{try{await navigator.clipboard.writeText(K)}catch{let e=document.createElement(`textarea`);e.value=K,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),_=(0,R.useCallback)(()=>l(!1),[]),v=(e,t=!1)=>(e.id===`ai-agent`?Gt(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:g}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Te,{}),(0,z.jsxs)(et,{children:[(0,z.jsxs)(tt,{ref:u,children:[d&&i===e&&(0,z.jsx)(rt,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)(nt,{"data-v5-accordion":!0,children:J.map(t=>{let r=!!n[t.id];return(0,z.jsx)(G,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:q(t,r),actions:v(t,r),actionsLayout:t.layout,onToggle:()=>m(t.id),onToggleDone:e=>h(t.id,e)},t.id)})})]}),(0,z.jsx)($t,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,z.jsx)(ae,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,z.jsx)(k,{onClose:()=>s(null)}),o===`ask-agent`&&(0,z.jsx)(T,{onClose:()=>s(null)}),o===`connect-email`&&(0,z.jsx)(x,{onClose:()=>s(null)}),o===`invite-team`&&(0,z.jsx)(ee,{onClose:()=>s(null)}),c&&(0,ge.createPortal)((0,z.jsx)(At,{onDismiss:_}),document.body)]})}var an=Fe;function on(){return(0,z.jsxs)(Ie,{children:[(0,z.jsx)(P,{style:{margin:0,color:V.eyebrowFg},children:`Launchpad`}),(0,z.jsx)(te,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:V.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function sn(){return(0,z.jsxs)(Le,{children:[(0,z.jsxs)(Re,{children:[(0,z.jsx)(b,{style:{margin:0,color:V.defaultFg},children:`Get help from admin copilot`}),(0,z.jsx)(ze,{"aria-hidden":`true`})]}),(0,z.jsx)(Be,{children:Ht.map(e=>(0,z.jsx)(Ue,{children:e},e))})]})}var X=l,Z={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},cn=1800,ln=110,un=`cubic-bezier(0.16, 1, 0.3, 1)`,dn=392,fn=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Q=s.section`
  animation: ${fn} 0.55s ${un} both;
  animation-delay: ${({$index:e=0})=>e*ln}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pn=s.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,mn=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,hn=s.div`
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
`,gn=s.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,_n=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,vn=s.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,yn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,bn=s.div`
  display: flex;
  border-bottom: 1px solid ${Z.cardBorder};
`,xn=s.button`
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
`,Sn=s.div`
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
`,Cn=s.div`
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
`,wn=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Z.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Tn=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,En=s(P)`
  && {
    margin: 0;
    color: ${Z.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Dn=s.button`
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
`,On=s.div`
  flex: 0 0 ${dn}px;
  width: ${dn}px;
  min-width: ${dn}px;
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
`,$=[`{More stuff}`,`Trial essentials`];$[0];var kn=$[1],An=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function jn(){let[e,t]=(0,R.useState)($[0]);return(0,z.jsxs)(an,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Q,{$index:0,children:(0,z.jsx)(on,{})}),(0,z.jsxs)(pn,{children:[(0,z.jsx)(Q,{$index:1,children:(0,z.jsx)(sn,{})}),(0,z.jsx)(Q,{$index:2,children:(0,z.jsxs)(mn,{children:[(0,z.jsx)(b,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Team performance`}),(0,z.jsxs)(hn,{children:[(0,z.jsx)(gn,{children:(0,z.jsx)(D,{"aria-hidden":`true`})}),(0,z.jsxs)(_n,{children:[(0,z.jsx)(w,{isBold:!0,style:{margin:0,color:Z.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,z.jsx)(w,{style:{margin:0,color:Z.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,z.jsx)(Q,{$index:3,children:(0,z.jsxs)(mn,{children:[(0,z.jsx)(vn,{children:(0,z.jsxs)(yn,{children:[(0,z.jsx)(b,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Keep exploring`}),(0,z.jsx)(P,{style:{margin:0,color:Z.descFg},children:`Get the most out of your x-day trial`})]})}),(0,z.jsx)(bn,{role:`tablist`,children:$.map(n=>(0,z.jsx)(xn,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===kn?(0,z.jsx)(rn,{}):(0,z.jsxs)(Sn,{children:[(0,z.jsx)(Cn,{children:An.map(e=>(0,z.jsxs)(wn,{children:[(0,z.jsxs)(Tn,{children:[(0,z.jsx)(w,{style:{margin:0,color:Z.defaultFg},children:e.title}),(0,z.jsx)(En,{children:e.subtitle})]}),(0,z.jsx)(Dn,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,z.jsx)(E,{"aria-hidden":`true`})})]},e.id))}),(0,z.jsx)(On,{"aria-hidden":`true`,children:(0,z.jsx)(`img`,{src:me,alt:``})})]})]})})]})]})}function Mn(){let[e,t]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),cn);return()=>window.clearTimeout(e)},[]),e?(0,z.jsx)(jn,{}):(0,z.jsx)(A,{})}var Nn={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Pn(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Fn=i`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,In=s.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,Ln=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Rn=s.div`
  display: flex;
`,zn=s.main`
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
`;function Bn(){let[e,t]=(0,R.useState)(0),[n,r]=(0,R.useState)(`admin-center`),[i,a]=(0,R.useState)(!1),[o,s]=ce(`welcome`),[c,l]=(0,R.useState)(0),[u,d]=(0,R.useState)(!1),[p,m]=(0,R.useState)(0),[h,g]=(0,R.useState)(null),[ee,v]=(0,R.useState)(!0),[y,b]=(0,R.useState)(!1),x=(0,R.useRef)(null),C=(0,R.useRef)(null),w=e=>{r(e),t(0),a(!1)},T=()=>{d(!1),s(`launchpad`),l(e=>e+1)},E=()=>{s(`launchpad`),d(!0)},D=()=>{d(!1)},k=()=>{m(e=>e+1),v(!1),b(!0)};(0,R.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=C.current;if(!e||!t||Pn()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),d(!1)},[y]);let A=(0,R.useCallback)(()=>{g(null),v(!0)},[]);return(0,z.jsxs)(f,{theme:Nn,children:[(0,z.jsx)(Fn,{}),(0,z.jsxs)(In,{children:[(0,z.jsx)(O,{currentProduct:n,onProductChange:w}),(0,z.jsxs)(Ln,{children:[(0,z.jsxs)(Rn,{children:[(0,z.jsx)(j,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,z.jsx)(S,{}),n===`ai-agents`&&i&&(0,z.jsx)(_,{})]}),(0,z.jsx)(zn,{children:(()=>{switch(o){case`welcome`:return(0,z.jsx)(se,{onComplete:E,onSkip:T},c);case`post-trial`:return(0,z.jsx)(Mn,{},c);default:return(0,z.jsx)(tn,{dropInKey:p,topSectionReady:ee,firstSlotRef:C,welcomeActive:u},c)}})()})]}),u&&(0,z.jsx)(ie,{onClose:D,onComplete:k,cardRef:x,doneCard:en,doneWidth:732}),h&&(0,z.jsx)(N,{source:h.source,target:h.target,onDone:A,children:(0,z.jsx)(en,{})})]})]})}(0,he.createRoot)(document.getElementById(`root`)).render((0,z.jsxs)(R.StrictMode,{children:[(0,z.jsx)(Bn,{}),(0,z.jsx)(d,{})]}));