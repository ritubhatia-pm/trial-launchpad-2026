import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,At as n,Bt as r,Ft as i,I as a,It as o,L as s,Nt as c,Pt as l,Vt as u,Z as d,_ as f,b as p,c as m,ct as h,dt as g,ft as _,g as ee,gt as v,ht as y,jt as b,l as x,lt as S,m as C,mt as w,o as T,p as te,pt as E,r as D,rt as O,s as k,t as A,u as j,ut as ne,v as re,x as M,y as ie,z as ae,zt as N}from"./LaunchpadMainContent-B5wAvUhx.js";import{t as oe}from"./ThemeProvider-RSyzPsBv.js";import{t as se}from"./PrototypeNav-DOUty7b-.js";import{t as ce}from"./TrialWelcome-DDRf7iPw.js";import{a as le,i as ue,n as de,o as fe,r as pe,s as P,t as F}from"./v2-launchpad-illustration-iVsr2O6e.js";import{t as me}from"./v5-idle-visual-CDgf57ef.js";import{t as I}from"./v5-copilot-visual-BKT1tmsI.js";var L=N(),R=e(u(),1),he=e(r(),1),z=v(),B=b,V={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},ge=B.white,_e=B.white,ve=B.white,ye=B.white,H=`cubic-bezier(0.16, 1, 0.3, 1)`,be=`cubic-bezier(0.33, 0, 0.2, 1)`,U=360,W=720,xe=1e3,Se=392,Ce=`100%`,we=l`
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
`,Te=c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,Ee=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,De=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Oe=560,ke=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ae=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,je=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Me=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Ne=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Pe=o.div`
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
`,Fe=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Ie=o.section`
  margin-bottom: 40px;
`,Le=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Re=o(t)`
  width: 18px;
  height: 18px;
  color: ${V.accent};
  flex-shrink: 0;
`,ze=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Be=o.button`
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
`;function Ve(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function He({children:e}){let t=Ve();return(0,z.jsx)(Be,{type:`button`,onMouseMove:t,children:e})}var Ue=o.span`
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
`;function We({children:e,icon:t,...n}){let r=Ve();return(0,z.jsxs)(Be,{type:`button`,onMouseMove:r,...n,children:[t&&(0,z.jsx)(Ue,{children:(0,z.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ge=o.button`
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
`;function Ke({children:e,icon:t,...n}){return(0,z.jsxs)(Ge,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,z.jsx)(t,{"aria-hidden":`true`}),e]})}var qe=o.div`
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
`,Je=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ye=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Xe=o.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ze=o.div`
  height: 100%;
  background: ${V.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Qe=o(y)`
  && {
    margin: 0;
    color: ${V.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,$e=o.div`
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
`,et=o.div`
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
`,tt=o.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  z-index: 1;
`,nt=o.div`
  position: absolute;
  left: 0;
  width: ${Ce};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?_e:ge};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${U}ms ${H},
    height ${U}ms ${H};

  ${({$wiping:e})=>e&&i`
      animation: ${Ee} ${W}ms ${be} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,rt=o.div`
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
    background: ${({$open:e,$wiping:t})=>e||t?ye:ve};
    clip-path: inset(0 0 0 100%);
    opacity: ${({$done:e,$wiping:t,$open:n})=>t||e&&!n?1:0};
    pointer-events: none;
  }

  ${({$wiping:e})=>e&&i`
      &::before {
        animation: ${Te} ${W}ms ${be} forwards;
      }
    `}

  ${({$done:e,$wiping:t,$open:n})=>e&&!t&&!n&&i`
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

  ${({$open:e})=>e&&i`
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
`,it=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${U}ms ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,at=o.div`
  overflow: hidden;
  min-height: 0;
`,ot=o.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${De} ${U}ms ${H} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,st=o.span`
  display: inline-flex;
  transition: transform ${U}ms ${H};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ct=o.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&i`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,lt=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,ut=o.span`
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

  ${({$done:e})=>e&&i`
      animation: ${Ne} 0.32s ${H} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,dt=o.span`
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
`,ft=o.button`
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
`,pt=o(ft)`
  height: 40px;
  padding: 10px 16px;
  background: ${V.emphasis};
  color: ${B.white};
`,mt=o(ft)`
  background: transparent;
  color: ${V.emphasis};
`,ht=o.button`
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
`,gt=o.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,_t=o.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${V.emphasis};
  white-space: nowrap;
`,vt=o.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${V.eyebrowFg};
  white-space: nowrap;
`,yt=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,bt=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,xt=o.div`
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
  animation: ${({$closing:e})=>e?i`
          ${bt} 0.22s ease-in both
        `:i`
          ${yt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,St=o.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${V.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Ct=o.div`
  flex: 1 1 0;
  min-width: 0;
`,wt=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${V.successFg};
`,Tt=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${V.emphasis};
`,Et=o.button`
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
`,Dt=3200,Ot=220;function kt({onDismiss:e}){let[t,n]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Dt);return()=>window.clearTimeout(e)},[]),(0,R.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Ot);return()=>window.clearTimeout(n)},[t,e]),(0,z.jsxs)(xt,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,z.jsx)(St,{"aria-hidden":`true`,children:(0,z.jsx)(a,{})}),(0,z.jsxs)(Ct,{children:[(0,z.jsx)(wt,{children:`Copied email to clipboard`}),(0,z.jsx)(Tt,{children:`Send an email to see how your support is shaping up`})]}),(0,z.jsx)(Et,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,z.jsx)(ae,{})})]})}var At={primary:pt,basic:mt};function jt(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,z.jsx)(Ke,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,z.jsx)(We,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,z.jsxs)(ht,{type:`button`,onClick:e.onClick,...t,children:[(0,z.jsx)(de,{"aria-hidden":`true`}),(0,z.jsxs)(gt,{children:[(0,z.jsx)(_t,{children:e.label}),(0,z.jsx)(vt,{children:e.sublabel})]})]},e.label);let n=At[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,z.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,z.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,z.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Mt(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,z.jsxs)(Nt,{children:[t&&(0,z.jsxs)(Pt,{children:[(0,z.jsx)(Ft,{children:`For admins like you`}),jt(t)]}),n&&(0,z.jsxs)(Pt,{children:[(0,z.jsx)(Ft,{children:`For your team`}),jt(n)]})]})}var G=(0,R.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:c=[],actionsLayout:l,onToggle:u,onToggleDone:d},f){let p=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),u())},m=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},h=(0,z.jsxs)(lt,{"data-accordion-chrome":!0,$open:t,children:[t?(0,z.jsx)(E,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,z.jsx)(w,{style:{margin:0,color:V.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,z.jsx)(y,{style:{margin:0,color:V.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,z.jsxs)(rt,{ref:f,"data-v5-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,z.jsxs)(ct,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:u,onKeyDown:t?void 0:p,"aria-expanded":t?void 0:!1,children:[(0,z.jsx)(ut,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?d(e):u():d(e)},onKeyDown:e=>m(e,e=>{n?t?d(e):u():d(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,z.jsx)(s,{"aria-hidden":`true`}):(0,z.jsx)(pe,{"aria-hidden":`true`})}),h,(0,z.jsx)(dt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),u()},onKeyDown:e=>m(e,()=>u()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,z.jsx)(st,{$open:t,"aria-hidden":`true`,children:(0,z.jsx)(O,{})})})]}),(0,z.jsx)(it,{$open:t,children:(0,z.jsx)(at,{children:t&&c.length>0&&(0,z.jsx)(ot,{children:l===`copilot-columns`?Mt(c):c.map(e=>jt(e))})})})]})}),Nt=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Pt=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,Ft=o.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${V.emphasis};
`,It=o.div`
  position: relative;
  flex: 0 0 ${Se}px;
  width: ${Se}px;
  min-width: ${Se}px;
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
`,Lt=o.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Oe}ms ${H}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Rt=o.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,zt=o.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?i`${e} ${U}ms ${H} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Bt(e,t){return e&&t?V.green100:V.blue200}var Vt=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ht={"ai-agent":m,knowledge:j,copilot:I,default:F},Ut={"ai-agent":k,knowledge:x,copilot:`Copilot knowledge illustration`},K=`support@joescoffee.zendesk.com`;function Wt(e){return e?[{label:`Ask AI agent customer questions`,icon:P,variant:`primary`}]:[{label:`Create an AI agent`,icon:P,variant:`primary`}]}function Gt(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function q(e,t=!1){return e.id===`ai-agent`?Gt(t):e.description}var J=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:P,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:fe,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:t,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:d,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:le,variant:`primary`},{label:`Share support email`,sublabel:K,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:ue,variant:`primary`}]}],Kt=J.length;function qt(e){return e?J.findIndex(t=>t.id===e):-1}function Jt(e){return e===`knowledge`}function Yt(e){return e===`copilot`}var Y=`idle`;function Xt(e,t){return e&&t?t:Y}function Zt(e){return e===Y?me:Ht[e]||Ht.default}function Qt({taskId:e,active:t,done:n}){let r=Xt(t,e),i=(0,R.useRef)(r),a=(0,R.useRef)(!0),[o,s]=(0,R.useState)(!1),[c,l]=(0,R.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,R.useEffect)(()=>{s(!0)},[]),(0,R.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=qt(e===Y?null:e),n=qt(r===Y?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Y});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},U);return()=>window.clearTimeout(s)},[r]);let u=Bt(t,n),d=c.incomingVisualKey??r,f=d===Y,p=Jt(d),m=Yt(d),h=c.direction>0?ke:Ae,g=c.direction>0?je:Me;return(0,z.jsxs)(It,{"aria-hidden":`true`,children:[(0,z.jsx)(Lt,{$color:u,$animate:o}),(0,z.jsxs)(Rt,{children:[c.outgoingVisualKey&&(0,z.jsx)(zt,{$layered:!0,$idleVisual:c.outgoingVisualKey===Y,$copilotVisual:Yt(c.outgoingVisualKey),$knowledgeVisual:Jt(c.outgoingVisualKey),$animation:g,src:Zt(c.outgoingVisualKey),alt:``}),d&&(0,z.jsx)(zt,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:Zt(d),alt:f?``:Ut[d]??``})]})]})}function $t(){let e=J[0];return(0,z.jsx)(G,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:q(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function en({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,R.useRef)(e).current,a=r&&!i,[o,s]=(0,R.useState)(()=>r?null:J[0].id),[c,l]=(0,R.useState)({}),[u,d]=(0,R.useState)(null),[m,h]=(0,R.useState)(null),[g,_]=(0,R.useState)(!1),v=(0,R.useRef)(c),y=(0,R.useRef)(0),b=(0,R.useRef)(null),[x,S]=(0,R.useState)(null),T=(0,R.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),D=(0,R.useCallback)(()=>{let e=b.current;if(!e||!o){S(null);return}let t=e.querySelector(`[data-v5-accordion-item][data-task-id="${o}"]`);if(!t){S(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();S({top:r.top-n.top,height:r.height})},[o]);(0,R.useEffect)(()=>{v.current=c},[c]),(0,R.useEffect)(()=>()=>window.clearTimeout(y.current),[]),(0,R.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),W);return()=>window.clearTimeout(e)},[u]),(0,R.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let O=e=>{s(t=>t===e?null:e)},k=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(y.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(y.current),y.current=window.setTimeout(()=>{let t=v.current,n=J.findIndex(t=>t.id===e),r=[...J.slice(n+1),...J.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},xe)},A=J.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),j=A===Kt,[ne,M]=(0,R.useState)(!1),[ae,N]=(0,R.useState)(!1),[oe,se]=(0,R.useState)(!1),ce=(0,R.useRef)(!1);(0,R.useEffect)(()=>{j&&!ce.current&&(ce.current=!0,M(!0))},[j]);let le=(0,R.useCallback)(()=>{M(!1),N(!0)},[]),ue=(0,R.useCallback)(()=>{M(!1),se(!0)},[]),de=(0,R.useCallback)(()=>{N(!1),M(!0)},[]),fe=(0,R.useCallback)(()=>{N(!1),se(!0)},[]);(0,R.useEffect)(()=>{D();let e=b.current;if(!e)return;let t=o?e.querySelector(`[data-v5-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(D);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,D);let r=window.setTimeout(D,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,D),window.clearTimeout(r)}},[o,D,i,t,u]);let pe=(0,R.useCallback)(async()=>{try{await navigator.clipboard.writeText(K)}catch{let e=document.createElement(`textarea`);e.value=K,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}_(!0)},[]),P=(0,R.useCallback)(()=>_(!1),[]),F=(e,t=!1)=>(e.id===`ai-agent`?Wt(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>h(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>h(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>h(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>h(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:pe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>h(`invite-team`)}:t),me=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,z.jsx)(G,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:q(e,!1),actions:F(e,!1),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id);if(s&&i)return(0,z.jsx)(G,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:q(e,!0),actions:F(e,!0),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?T(`ai-agent`):!!c[e.id];return(0,z.jsx)(G,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:q(e,d),actions:F(e,d),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id)},I=a&&o===`ai-agent`,L=I?`ai-agent`:o,B=I||!a&&!!o,ge=I?!1:L?T(L):!1;return oe?(0,z.jsx)(jn,{}):(0,z.jsxs)(Pe,{"aria-label":`Launchpad`,children:[(0,z.jsx)(we,{}),(0,z.jsx)(an,{}),(0,z.jsx)(on,{}),(0,z.jsxs)(`section`,{children:[(0,z.jsxs)(qe,{children:[(0,z.jsxs)(Je,{children:[(0,z.jsx)(E,{tag:`h2`,style:{margin:0,color:V.defaultFg},children:`Set up your trial essentials`}),(0,z.jsx)(w,{style:{margin:0,color:V.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,z.jsxs)(Ye,{children:[(0,z.jsxs)(Qe,{children:[A,` of `,Kt,` completed`]}),(0,z.jsx)(Xe,{children:(0,z.jsx)(Ze,{style:{width:`${A/Kt*100}%`}})})]})]}),(0,z.jsxs)($e,{children:[(0,z.jsxs)(et,{ref:b,children:[x&&u===o&&(0,z.jsx)(nt,{$top:x.top,$height:x.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)(tt,{"data-v5-accordion":!0,children:J.map(e=>me(e))})]}),(0,z.jsx)(Qt,{taskId:L,active:B,done:ge})]})]}),m===`articles`&&(0,z.jsx)(ie,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>h(null),onResolved:()=>h(null)}),m===`add`&&(0,z.jsx)(te,{onClose:()=>h(null)}),m===`ask-agent`&&(0,z.jsx)(C,{onClose:()=>h(null)}),m===`connect-email`&&(0,z.jsx)(ee,{onClose:()=>h(null)}),m===`invite-team`&&(0,z.jsx)(f,{onClose:()=>h(null)}),ne&&!ae&&(0,z.jsx)(p,{onSeePlans:le,onKeepExploring:ue,onClose:()=>M(!1)}),ae&&(0,z.jsx)(re,{onNotNow:fe,onClose:de}),g&&(0,he.createPortal)((0,z.jsx)(kt,{onDismiss:P}),document.body)]})}var tn=()=>Object.fromEntries(J.map(e=>[e.id,!0]));function nn(){let[e,t]=(0,R.useState)(null),[n,r]=(0,R.useState)(tn),[i,a]=(0,R.useState)(null),[o,s]=(0,R.useState)(null),[c,l]=(0,R.useState)(!1),u=(0,R.useRef)(null),[d,p]=(0,R.useState)(null),m=(0,R.useCallback)(()=>{let t=u.current;if(!t||!e){p(null);return}let n=t.querySelector(`[data-v5-accordion-item][data-task-id="${e}"]`);if(!n){p(null);return}let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();p({top:i.top-r.top,height:i.height})},[e]);(0,R.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),W);return()=>window.clearTimeout(e)},[i]),(0,R.useEffect)(()=>{m();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v5-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(m);r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,m);let i=window.setTimeout(m,376);return()=>{r.disconnect(),window.removeEventListener(`resize`,m),window.clearTimeout(i)}},[e,m,i]);let h=e=>{t(t=>t===e?null:e)},g=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},_=(0,R.useCallback)(async()=>{try{await navigator.clipboard.writeText(K)}catch{let e=document.createElement(`textarea`);e.value=K,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),v=(0,R.useCallback)(()=>l(!1),[]),y=(e,t=!1)=>(e.id===`ai-agent`?Wt(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:_}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(we,{}),(0,z.jsxs)($e,{children:[(0,z.jsxs)(et,{ref:u,children:[d&&i===e&&(0,z.jsx)(nt,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)(tt,{"data-v5-accordion":!0,children:J.map(t=>{let r=!!n[t.id];return(0,z.jsx)(G,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:q(t,r),actions:y(t,r),actionsLayout:t.layout,onToggle:()=>h(t.id),onToggleDone:e=>g(t.id,e)},t.id)})})]}),(0,z.jsx)(Qt,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,z.jsx)(ie,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,z.jsx)(te,{onClose:()=>s(null)}),o===`ask-agent`&&(0,z.jsx)(C,{onClose:()=>s(null)}),o===`connect-email`&&(0,z.jsx)(ee,{onClose:()=>s(null)}),o===`invite-team`&&(0,z.jsx)(f,{onClose:()=>s(null)}),c&&(0,he.createPortal)((0,z.jsx)(kt,{onDismiss:v}),document.body)]})}var rn=Pe;function an(){return(0,z.jsxs)(Fe,{children:[(0,z.jsx)(y,{style:{margin:0,color:V.eyebrowFg},children:`Launchpad`}),(0,z.jsx)(_,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:V.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function on(){return(0,z.jsxs)(Ie,{children:[(0,z.jsxs)(Le,{children:[(0,z.jsx)(E,{style:{margin:0,color:V.defaultFg},children:`Get help from admin copilot`}),(0,z.jsx)(Re,{"aria-hidden":`true`})]}),(0,z.jsx)(ze,{children:Vt.map(e=>(0,z.jsx)(He,{children:e},e))})]})}var X=b,Z={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},sn=1800,cn=110,ln=`cubic-bezier(0.16, 1, 0.3, 1)`,un=392,dn=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Q=o.section`
  animation: ${dn} 0.55s ${ln} both;
  animation-delay: ${({$index:e=0})=>e*cn}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fn=o.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,pn=o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,mn=o.div`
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
`,hn=o.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,gn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,_n=o.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,vn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,yn=o.div`
  display: flex;
  border-bottom: 1px solid ${Z.cardBorder};
`,bn=o.button`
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
`,xn=o.div`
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
`,Sn=o.div`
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
`,Cn=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Z.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,wn=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Tn=o(y)`
  && {
    margin: 0;
    color: ${Z.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,En=o.button`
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
`,Dn=o.div`
  flex: 0 0 ${un}px;
  width: ${un}px;
  min-width: ${un}px;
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
`,$=[`{More stuff}`,`Trial essentials`];$[0];var On=$[1],kn=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function An(){let[e,t]=(0,R.useState)($[0]);return(0,z.jsxs)(rn,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Q,{$index:0,children:(0,z.jsx)(an,{})}),(0,z.jsxs)(fn,{children:[(0,z.jsx)(Q,{$index:1,children:(0,z.jsx)(on,{})}),(0,z.jsx)(Q,{$index:2,children:(0,z.jsxs)(pn,{children:[(0,z.jsx)(E,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Team performance`}),(0,z.jsxs)(mn,{children:[(0,z.jsx)(hn,{children:(0,z.jsx)(T,{"aria-hidden":`true`})}),(0,z.jsxs)(gn,{children:[(0,z.jsx)(w,{isBold:!0,style:{margin:0,color:Z.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,z.jsx)(w,{style:{margin:0,color:Z.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,z.jsx)(Q,{$index:3,children:(0,z.jsxs)(pn,{children:[(0,z.jsx)(_n,{children:(0,z.jsxs)(vn,{children:[(0,z.jsx)(E,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Keep exploring`}),(0,z.jsx)(y,{style:{margin:0,color:Z.descFg},children:`Get the most out of your x-day trial`})]})}),(0,z.jsx)(yn,{role:`tablist`,children:$.map(n=>(0,z.jsx)(bn,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===On?(0,z.jsx)(nn,{}):(0,z.jsxs)(xn,{children:[(0,z.jsx)(Sn,{children:kn.map(e=>(0,z.jsxs)(Cn,{children:[(0,z.jsxs)(wn,{children:[(0,z.jsx)(w,{style:{margin:0,color:Z.defaultFg},children:e.title}),(0,z.jsx)(Tn,{children:e.subtitle})]}),(0,z.jsx)(En,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,z.jsx)(O,{"aria-hidden":`true`})})]},e.id))}),(0,z.jsx)(Dn,{"aria-hidden":`true`,children:(0,z.jsx)(`img`,{src:F,alt:``})})]})]})})]})]})}function jn(){let[e,t]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),sn);return()=>window.clearTimeout(e)},[]),e?(0,z.jsx)(An,{}):(0,z.jsx)(D,{})}var Mn={...n,borderRadii:{...n.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Nn(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Pn=l`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Fn=o.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,In=o.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Ln=o.div`
  display: flex;
`,Rn=o.main`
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
`;function zn(){let[e,t]=(0,R.useState)(0),[n,r]=(0,R.useState)(`admin-center`),[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(`welcome`),[c,l]=(0,R.useState)(0),[u,d]=(0,R.useState)(!1),[f,p]=(0,R.useState)(0),[m,_]=(0,R.useState)(null),[ee,v]=(0,R.useState)(!0),[y,b]=(0,R.useState)(!1),x=(0,R.useRef)(null),C=(0,R.useRef)(null),w=e=>{r(e),t(0),a(!1)},T=e=>{d(!1),_(null),v(!0),b(!1),s(e),l(e=>e+1)},te=()=>{d(!1),s(`launchpad`),l(e=>e+1)},E=()=>{s(`launchpad`),d(!0)},D=()=>{d(!1)},O=()=>{p(e=>e+1),v(!1),b(!0)};(0,R.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=C.current;if(!e||!t||Nn()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),d(!1)},[y]);let k=(0,R.useCallback)(()=>{_(null),v(!0)},[]);return(0,z.jsxs)(oe,{theme:Mn,children:[(0,z.jsx)(Pn,{}),(0,z.jsxs)(Fn,{children:[(0,z.jsx)(g,{currentProduct:n,onProductChange:w}),(0,z.jsxs)(In,{children:[(0,z.jsxs)(Ln,{children:[(0,z.jsx)(h,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,z.jsx)(S,{}),n===`ai-agents`&&i&&(0,z.jsx)(ne,{})]}),(0,z.jsx)(Rn,{children:(()=>{switch(o){case`welcome`:return(0,z.jsx)(ce,{onComplete:E,onSkip:te},c);case`post-trial`:return(0,z.jsx)(jn,{},c);default:return(0,z.jsx)(en,{dropInKey:f,topSectionReady:ee,firstSlotRef:C,welcomeActive:u},c)}})()})]}),(0,z.jsx)(se,{current:o,onSelect:T}),u&&(0,z.jsx)(M,{onClose:D,onComplete:O,cardRef:x,doneCard:$t,doneWidth:732}),m&&(0,z.jsx)(A,{source:m.source,target:m.target,onDone:k,children:(0,z.jsx)($t,{})})]})]})}(0,L.createRoot)(document.getElementById(`root`)).render((0,z.jsx)(R.StrictMode,{children:(0,z.jsx)(zn,{})}));