import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,At as n,Bt as r,Ft as i,I as a,It as o,L as s,Nt as c,Pt as l,Vt as u,Z as d,_ as f,b as p,c as m,ct as h,dt as g,ft as _,g as ee,gt as v,ht as y,jt as b,l as x,lt as S,m as C,mt as w,o as T,p as te,pt as E,r as D,rt as O,s as k,t as A,u as j,ut as M,v as ne,x as re,y as ie,z as ae,zt as N}from"./LaunchpadMainContent-BKNojq0D.js";import{t as oe}from"./ThemeProvider-FAVmpcBb.js";import{t as P}from"./PrototypeNav-UGyE8lzA.js";import{t as se}from"./TrialWelcome-CoXyzmzS.js";import{a as F,i as I,n as ce,o as le,r as ue,s as de,t as fe}from"./v2-launchpad-illustration-B9im1KaH.js";var L=e(u(),1),pe=e(r(),1),me=N(),R=``+new URL(`v4-idle-visual-CwO3gaJs.png`,import.meta.url).href,z=v(),B=b,V={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},H=B.white,U=B.white,he=B.white,ge=B.white,W=`cubic-bezier(0.16, 1, 0.3, 1)`,_e=`cubic-bezier(0.33, 0, 0.2, 1)`,G=360,K=720,ve=1e3,ye=40,be=36,xe=`100%`,Se=l`
  [data-v4-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v4-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v4-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v4-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v4-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v4-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v4-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v4-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v4-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v4-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
    opacity: 1 !important;
  }
`,Ce=c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,we=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Te=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ee=560,De=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Oe=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ke=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Ae=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,je=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Me=o.div`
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
`,Ne=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Pe=o.section`
  margin-bottom: 40px;
`,Fe=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Ie=o(t)`
  width: 18px;
  height: 18px;
  color: ${V.accent};
  flex-shrink: 0;
`,Le=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Re=o.button`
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
`;function ze(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Be({children:e}){let t=ze();return(0,z.jsx)(Re,{type:`button`,onMouseMove:t,children:e})}var Ve=o.span`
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
`;function He({children:e,icon:t,...n}){let r=ze();return(0,z.jsxs)(Re,{type:`button`,onMouseMove:r,...n,children:[t&&(0,z.jsx)(Ve,{children:(0,z.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ue=o.button`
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
`;function We({children:e,icon:t,...n}){return(0,z.jsxs)(Ue,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,z.jsx)(t,{"aria-hidden":`true`}),e]})}var Ge=o.div`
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
`,Ke=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,qe=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Je=o.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ye=o.div`
  height: 100%;
  background: ${V.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Xe=o(y)`
  && {
    margin: 0;
    color: ${V.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Ze=o.div`
  display: flex;
  align-items: stretch;
  gap: ${ye}px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 24px;
  }
`,Qe=o.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${V.cardBorder};
  border-radius: 16px;
  /* Figma 981:70630 — solid white card list; visual pane carries open/done tint. */
  background: ${B.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`,$e=o.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  z-index: 1;
`,et=o.div`
  position: absolute;
  left: 0;
  width: ${xe};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?U:H};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${G}ms ${W},
    height ${G}ms ${W};

  ${({$wiping:e})=>e&&i`
      animation: ${we} ${K}ms ${_e} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,tt=o.div`
  display: flex;
  flex-direction: column;
  gap: ${({$open:e})=>e?`32px`:`0`};
  position: relative;
  overflow: hidden;
  padding: ${({$open:e})=>e?`32px 20px 40px 40px`:`20px`};
  min-height: ${({$open:e})=>e?`auto`:`80px`};
  box-sizing: border-box;
  justify-content: ${({$open:e})=>e?`flex-start`:`center`};
  border-bottom: 1px solid
    ${({$open:e})=>e?V.cardBorderSubtle:V.cardBorder};
  background: ${B.white};

  /* Done — solid green tint (closed-done + wipe-in animation). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: ${({$open:e,$wiping:t})=>e||t?ge:he};
    clip-path: inset(0 0 0 100%);
    opacity: ${({$done:e,$wiping:t,$open:n})=>t||e&&!n?1:0};
    pointer-events: none;
  }

  ${({$wiping:e})=>e&&i`
      &::before {
        animation: ${Ce} ${K}ms ${_e} forwards;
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
`,nt=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${G}ms ${W};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,rt=o.div`
  overflow: hidden;
  min-height: 0;
`,it=o.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  animation: ${Te} ${G}ms ${W} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,at=o.span`
  display: inline-flex;
  transition: transform ${G}ms ${W};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ot=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&i`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,st=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
  pointer-events: none;
`,ct=o.div`
  display: flex;
  align-items: center;
  gap: ${({$open:e,$done:t})=>e||t?`2px`:`8px`};
  flex-shrink: 0;
`,lt=o.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${V.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${B.grey[600]};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ut=o.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;
  animation: ${je} 0.32s ${W} both;

  svg {
    width: 16px;
    height: 16px;
    color: ${V.successFg};
  }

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
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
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
`,Dt=3200,Ot=220;function kt({onDismiss:e}){let[t,n]=(0,L.useState)(!1);return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Dt);return()=>window.clearTimeout(e)},[]),(0,L.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Ot);return()=>window.clearTimeout(n)},[t,e]),(0,z.jsxs)(xt,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,z.jsx)(St,{"aria-hidden":`true`,children:(0,z.jsx)(a,{})}),(0,z.jsxs)(Ct,{children:[(0,z.jsx)(wt,{children:`Copied email to clipboard`}),(0,z.jsx)(Tt,{children:`Send an email to see how your support is shaping up`})]}),(0,z.jsx)(Et,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,z.jsx)(ae,{})})]})}var At={primary:pt,basic:mt};function jt(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,z.jsx)(We,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,z.jsx)(He,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,z.jsxs)(ht,{type:`button`,onClick:e.onClick,...t,children:[(0,z.jsx)(ce,{"aria-hidden":`true`}),(0,z.jsxs)(gt,{children:[(0,z.jsx)(_t,{children:e.label}),(0,z.jsx)(vt,{children:e.sublabel})]})]},e.label);let n=At[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,z.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,z.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,z.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Mt(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,z.jsxs)(Nt,{children:[t&&(0,z.jsxs)(Pt,{children:[(0,z.jsx)(Ft,{children:`For admins like you`}),jt(t)]}),n&&(0,z.jsxs)(Pt,{children:[(0,z.jsx)(Ft,{children:`For your team`}),jt(n)]})]})}var q=(0,L.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:c=[],actionsLayout:l,onToggle:u,onToggleDone:d},f){let p=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),u())},m=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},h=(0,z.jsxs)(st,{"data-accordion-chrome":!0,children:[t?(0,z.jsx)(E,{isBold:!0,style:{margin:0,color:V.defaultFg,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,z.jsx)(w,{style:{margin:0,color:V.defaultFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,z.jsx)(y,{style:{margin:0,color:V.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,z.jsxs)(tt,{ref:f,"data-v4-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,z.jsxs)(ot,{"data-accordion-chrome":!0,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:u,onKeyDown:t?void 0:p,"aria-expanded":t?void 0:!1,children:[h,(0,z.jsxs)(ct,{$open:t,$done:n,"data-accordion-chrome":!0,children:[t&&!n&&(0,z.jsxs)(lt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),d(e)},onKeyDown:e=>m(e,e=>d(e)),"aria-label":`Mark as done`,children:[(0,z.jsx)(ue,{"aria-hidden":`true`}),`Mark as done`]}),n&&(0,z.jsx)(ut,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),t?d(e):u()},onKeyDown:e=>m(e,e=>{t?d(e):u()}),"aria-label":t?`Mark as not done`:`Expand`,children:(0,z.jsx)(s,{"aria-hidden":`true`})}),(0,z.jsx)(dt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),u()},onKeyDown:e=>m(e,()=>u()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,z.jsx)(at,{$open:t,"aria-hidden":`true`,children:(0,z.jsx)(O,{})})})]})]}),(0,z.jsx)(nt,{$open:t,children:(0,z.jsx)(rt,{children:t&&c.length>0&&(0,z.jsx)(it,{children:l===`copilot-columns`?Mt(c):c.map(e=>jt(e))})})})]})}),Nt=o.div`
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
  flex: 0 0 calc((100% - ${ye}px) * ${be/100});
  width: calc((100% - ${ye}px) * ${be/100});
  min-width: 0;
  align-self: stretch;
  padding: 32px 24px;
  box-sizing: border-box;
  border: 1px solid #e8eaec;
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-height: 280px;
    padding: 24px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Lt=o.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Ee}ms ${W}`:`none`};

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
  max-width: ${({$idleVisual:e,$knowledgeVisual:t})=>e?`min(100%, 420px)`:t?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?i`${e} ${G}ms ${W} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Bt(e,t){return e&&t?V.green100:V.blue200}var Vt=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ht={"ai-agent":m,knowledge:j,copilot:j,default:fe},Ut={"ai-agent":k,knowledge:x,copilot:x},J=`support@joescoffee.zendesk.com`,Y=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent customer questions`,icon:de,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:le,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:t,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:d,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:F,variant:`primary`},{label:`Share support email`,sublabel:J,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:I,variant:`primary`}]}],Wt=Y.length;function Gt(e){return e?Y.findIndex(t=>t.id===e):-1}function Kt(e){return e===`knowledge`||e===`copilot`}var X=`idle`;function qt(e,t){return e&&t?t:X}function Jt(e){return e===X?R:Ht[e]||Ht.default}function Yt({taskId:e,active:t,done:n}){let r=qt(t,e),i=(0,L.useRef)(r),a=(0,L.useRef)(!0),[o,s]=(0,L.useState)(!1),[c,l]=(0,L.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,L.useEffect)(()=>{s(!0)},[]),(0,L.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Gt(e===X?null:e),n=Gt(r===X?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===X});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},G);return()=>window.clearTimeout(s)},[r]);let u=Bt(t,n),d=c.incomingVisualKey??r,f=d===X,p=Kt(d),m=c.direction>0?De:Oe,h=c.direction>0?ke:Ae;return(0,z.jsxs)(It,{"aria-hidden":`true`,children:[(0,z.jsx)(Lt,{$color:u,$animate:o}),(0,z.jsxs)(Rt,{children:[c.outgoingVisualKey&&(0,z.jsx)(zt,{$layered:!0,$idleVisual:c.outgoingVisualKey===X,$knowledgeVisual:Kt(c.outgoingVisualKey),$animation:h,src:Jt(c.outgoingVisualKey),alt:``}),d&&(0,z.jsx)(zt,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?m:void 0,src:Jt(d),alt:f?``:Ut[d]??``})]})]})}function Xt(){let e=Y[0];return(0,z.jsx)(q,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:e.description,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Zt({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,L.useRef)(e).current,a=r&&!i,[o,s]=(0,L.useState)(()=>r?null:Y[0].id),[c,l]=(0,L.useState)({}),[u,d]=(0,L.useState)(null),[m,h]=(0,L.useState)(null),[g,v]=(0,L.useState)(!1),b=(0,L.useRef)(c),x=(0,L.useRef)(0),S=(0,L.useRef)(null),[T,D]=(0,L.useState)(null),O=(0,L.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),k=(0,L.useCallback)(()=>{let e=S.current;if(!e||!o){D(null);return}let t=e.querySelector(`[data-v4-accordion-item][data-task-id="${o}"]`);if(!t){D(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();D({top:r.top-n.top,height:r.height})},[o]);(0,L.useEffect)(()=>{b.current=c},[c]),(0,L.useEffect)(()=>()=>window.clearTimeout(x.current),[]),(0,L.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),K);return()=>window.clearTimeout(e)},[u]),(0,L.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let A=e=>{s(t=>t===e?null:e)},j=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(x.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(x.current),x.current=window.setTimeout(()=>{let t=b.current,n=Y.findIndex(t=>t.id===e),r=[...Y.slice(n+1),...Y.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},ve)},M=Y.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),re=M===Wt,[ae,N]=(0,L.useState)(!1),[oe,P]=(0,L.useState)(!1),[se,F]=(0,L.useState)(!1),I=(0,L.useRef)(!1);(0,L.useEffect)(()=>{re&&!I.current&&(I.current=!0,N(!0))},[re]);let ce=(0,L.useCallback)(()=>{N(!1),P(!0)},[]),le=(0,L.useCallback)(()=>{N(!1),F(!0)},[]),ue=(0,L.useCallback)(()=>{P(!1),N(!0)},[]),de=(0,L.useCallback)(()=>{P(!1),F(!0)},[]);(0,L.useEffect)(()=>{k();let e=S.current;if(!e)return;let t=o?e.querySelector(`[data-v4-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(k);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,k);let r=window.setTimeout(k,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,k),window.clearTimeout(r)}},[o,k,i,t,u]);let fe=(0,L.useCallback)(async()=>{try{await navigator.clipboard.writeText(J)}catch{let e=document.createElement(`textarea`);e.value=J,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}v(!0)},[]),me=(0,L.useCallback)(()=>v(!1),[]),R=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent customer questions`?{...t,onClick:()=>h(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>h(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>h(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>h(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:fe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>h(`invite-team`)}:t),B=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,z.jsx)(q,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:e.description,actions:R(e),actionsLayout:e.layout,onToggle:()=>A(e.id),onToggleDone:t=>j(e.id,t)},e.id);if(s&&i)return(0,z.jsx)(q,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:e.description,actions:R(e),actionsLayout:e.layout,onToggle:()=>A(e.id),onToggleDone:t=>j(e.id,t)},e.id);let l=!a&&o===e.id,d=!!c[e.id];return(0,z.jsx)(q,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:e.description,actions:R(e),actionsLayout:e.layout,onToggle:()=>A(e.id),onToggleDone:t=>j(e.id,t)},e.id)},H=a&&o===`ai-agent`,U=H?`ai-agent`:o,he=H||!a&&!!o,ge=H?!1:U?O(U):!1;return se?(0,z.jsx)(Pn,{}):(0,z.jsxs)(Me,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Se,{}),(0,z.jsxs)(Ne,{children:[(0,z.jsx)(y,{style:{margin:0,color:V.eyebrowFg},children:`Launchpad`}),(0,z.jsx)(_,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:V.defaultFg},children:`Unlock the full potential of Zendesk`})]}),(0,z.jsxs)(Pe,{children:[(0,z.jsxs)(Fe,{children:[(0,z.jsx)(E,{style:{margin:0,color:V.defaultFg},children:`Get help from admin copilot`}),(0,z.jsx)(Ie,{"aria-hidden":`true`})]}),(0,z.jsx)(Le,{children:Vt.map(e=>(0,z.jsx)(Be,{children:e},e))})]}),(0,z.jsxs)(`section`,{children:[(0,z.jsxs)(Ge,{children:[(0,z.jsxs)(Ke,{children:[(0,z.jsx)(E,{tag:`h2`,style:{margin:0,color:V.defaultFg},children:`Set up your trial essentials`}),(0,z.jsx)(w,{style:{margin:0,color:V.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,z.jsxs)(qe,{children:[(0,z.jsxs)(Xe,{children:[M,` of `,Wt,` completed`]}),(0,z.jsx)(Je,{children:(0,z.jsx)(Ye,{style:{width:`${M/Wt*100}%`}})})]})]}),(0,z.jsxs)(Ze,{children:[(0,z.jsxs)(Qe,{ref:S,children:[T&&u===o&&(0,z.jsx)(et,{$top:T.top,$height:T.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)($e,{"data-v4-accordion":!0,children:Y.map(e=>B(e))})]}),(0,z.jsx)(Yt,{taskId:U,active:he,done:ge})]})]}),m===`articles`&&(0,z.jsx)(ie,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>h(null),onResolved:()=>h(null)}),m===`add`&&(0,z.jsx)(te,{onClose:()=>h(null)}),m===`ask-agent`&&(0,z.jsx)(C,{onClose:()=>h(null)}),m===`connect-email`&&(0,z.jsx)(ee,{onClose:()=>h(null)}),m===`invite-team`&&(0,z.jsx)(f,{onClose:()=>h(null)}),ae&&!oe&&(0,z.jsx)(p,{onSeePlans:ce,onKeepExploring:le,onClose:()=>N(!1)}),oe&&(0,z.jsx)(ne,{onNotNow:de,onClose:ue}),g&&(0,pe.createPortal)((0,z.jsx)(kt,{onDismiss:me}),document.body)]})}var Qt=()=>Object.fromEntries(Y.map(e=>[e.id,!0]));function $t(){let[e,t]=(0,L.useState)(null),[n,r]=(0,L.useState)(Qt),[i,a]=(0,L.useState)(null),[o,s]=(0,L.useState)(null),[c,l]=(0,L.useState)(!1),u=(0,L.useRef)(null),[d,p]=(0,L.useState)(null),m=(0,L.useCallback)(()=>{let t=u.current;if(!t||!e){p(null);return}let n=t.querySelector(`[data-v4-accordion-item][data-task-id="${e}"]`);if(!n){p(null);return}let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();p({top:i.top-r.top,height:i.height})},[e]);(0,L.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),K);return()=>window.clearTimeout(e)},[i]),(0,L.useEffect)(()=>{m();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v4-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(m);r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,m);let i=window.setTimeout(m,376);return()=>{r.disconnect(),window.removeEventListener(`resize`,m),window.clearTimeout(i)}},[e,m,i]);let h=e=>{t(t=>t===e?null:e)},g=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},_=(0,L.useCallback)(async()=>{try{await navigator.clipboard.writeText(J)}catch{let e=document.createElement(`textarea`);e.value=J,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),v=(0,L.useCallback)(()=>l(!1),[]),y=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent customer questions`?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:_}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Se,{}),(0,z.jsxs)(Ze,{children:[(0,z.jsxs)(Qe,{ref:u,children:[d&&i===e&&(0,z.jsx)(et,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)($e,{"data-v4-accordion":!0,children:Y.map(t=>(0,z.jsx)(q,{taskId:t.id,open:e===t.id,done:!!n[t.id],wiping:i===t.id,title:t.title,description:t.description,actions:y(t),actionsLayout:t.layout,onToggle:()=>h(t.id),onToggleDone:e=>g(t.id,e)},t.id))})]}),(0,z.jsx)(Yt,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,z.jsx)(ie,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,z.jsx)(te,{onClose:()=>s(null)}),o===`ask-agent`&&(0,z.jsx)(C,{onClose:()=>s(null)}),o===`connect-email`&&(0,z.jsx)(ee,{onClose:()=>s(null)}),o===`invite-team`&&(0,z.jsx)(f,{onClose:()=>s(null)}),c&&(0,pe.createPortal)((0,z.jsx)(kt,{onDismiss:v}),document.body)]})}var en=b,Z={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,green100:`#eff9e6`,placeholderFg:`#eae9e8`},tn=1800,nn=110,rn=`cubic-bezier(0.16, 1, 0.3, 1)`,an=40,on=36,sn=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Q=o.section`
  animation: ${sn} 0.55s ${rn} both;
  animation-delay: ${({$index:e=0})=>e*nn}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cn=o.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${en.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,ln=o.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,un=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,dn=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,fn=o(t)`
  width: 20px;
  height: 20px;
  color: #8158b3;
  flex-shrink: 0;
`,pn=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,mn=o.button`
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${Z.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.14);
  }
`,hn=o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,gn=o.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${en.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,_n=o.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,vn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,yn=o.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,bn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,xn=o.div`
  display: flex;
  border-bottom: 1px solid ${Z.cardBorder};
`,Sn=o.button`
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
`,Cn=o.div`
  display: flex;
  align-items: stretch;
  gap: ${an}px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 24px;
  }
`,wn=o.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${en.white};
  overflow: hidden;
`,Tn=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Z.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,En=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Dn=o(y)`
  && {
    margin: 0;
    color: ${Z.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,On=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Z.emphasis};
  cursor: pointer;
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`,kn=o.div`
  flex: 0 0 calc((100% - ${an}px) * ${on/100});
  width: calc((100% - ${an}px) * ${on/100});
  min-width: 0;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${Z.green100};
  border: 1px solid #e8eaec;
  border-radius: 16px;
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
    min-height: 280px;
  }
`,An=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],$=[`{More stuff}`,`Trial essentials`];$[0];var jn=$[1],Mn=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Nn(){let[e,t]=(0,L.useState)($[0]);return(0,z.jsxs)(cn,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Q,{$index:0,children:(0,z.jsxs)(un,{children:[(0,z.jsx)(y,{style:{margin:0,color:Z.eyebrowFg},children:`Launchpad`}),(0,z.jsx)(_,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:Z.defaultFg},children:`Unlock the full potential of Zendesk`})]})}),(0,z.jsxs)(ln,{children:[(0,z.jsxs)(Q,{$index:1,children:[(0,z.jsxs)(dn,{children:[(0,z.jsx)(E,{style:{margin:0,color:Z.defaultFg},children:`Get help from admin copilot`}),(0,z.jsx)(fn,{"aria-hidden":`true`})]}),(0,z.jsx)(pn,{children:An.map(e=>(0,z.jsx)(mn,{type:`button`,children:e},e))})]}),(0,z.jsx)(Q,{$index:2,children:(0,z.jsxs)(hn,{children:[(0,z.jsx)(E,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Team performance`}),(0,z.jsxs)(gn,{children:[(0,z.jsx)(_n,{children:(0,z.jsx)(T,{"aria-hidden":`true`})}),(0,z.jsxs)(vn,{children:[(0,z.jsx)(w,{isBold:!0,style:{margin:0,color:Z.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,z.jsx)(w,{style:{margin:0,color:Z.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,z.jsx)(Q,{$index:3,children:(0,z.jsxs)(hn,{children:[(0,z.jsx)(yn,{children:(0,z.jsxs)(bn,{children:[(0,z.jsx)(E,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Keep exploring`}),(0,z.jsx)(y,{style:{margin:0,color:Z.descFg},children:`Get the most out of your x-day trial`})]})}),(0,z.jsx)(xn,{role:`tablist`,children:$.map(n=>(0,z.jsx)(Sn,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===jn?(0,z.jsx)($t,{}):(0,z.jsxs)(Cn,{children:[(0,z.jsx)(wn,{children:Mn.map(e=>(0,z.jsxs)(Tn,{children:[(0,z.jsxs)(En,{children:[(0,z.jsx)(w,{style:{margin:0,color:Z.defaultFg},children:e.title}),(0,z.jsx)(Dn,{children:e.subtitle})]}),(0,z.jsx)(On,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,z.jsx)(O,{"aria-hidden":`true`})})]},e.id))}),(0,z.jsx)(kn,{children:(0,z.jsx)(`img`,{src:j,alt:x})})]})]})})]})]})}function Pn(){let[e,t]=(0,L.useState)(!1);return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),tn);return()=>window.clearTimeout(e)},[]),e?(0,z.jsx)(Nn,{}):(0,z.jsx)(D,{})}var Fn={...n,borderRadii:{...n.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function In(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Ln=l`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Rn=o.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,zn=o.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Bn=o.div`
  display: flex;
`,Vn=o.main`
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
`;function Hn(){let[e,t]=(0,L.useState)(0),[n,r]=(0,L.useState)(`admin-center`),[i,a]=(0,L.useState)(!1),[o,s]=(0,L.useState)(`welcome`),[c,l]=(0,L.useState)(0),[u,d]=(0,L.useState)(!1),[f,p]=(0,L.useState)(0),[m,_]=(0,L.useState)(null),[ee,v]=(0,L.useState)(!0),[y,b]=(0,L.useState)(!1),x=(0,L.useRef)(null),C=(0,L.useRef)(null),w=e=>{r(e),t(0),a(!1)},T=e=>{d(!1),_(null),v(!0),b(!1),s(e),l(e=>e+1)},te=()=>{d(!1),s(`launchpad`),l(e=>e+1)},E=()=>{s(`launchpad`),d(!0)},D=()=>{d(!1)},O=()=>{p(e=>e+1),v(!1),b(!0)};(0,L.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=C.current;if(!e||!t||In()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),d(!1)},[y]);let k=(0,L.useCallback)(()=>{_(null),v(!0)},[]);return(0,z.jsxs)(oe,{theme:Fn,children:[(0,z.jsx)(Ln,{}),(0,z.jsxs)(Rn,{children:[(0,z.jsx)(g,{currentProduct:n,onProductChange:w}),(0,z.jsxs)(zn,{children:[(0,z.jsxs)(Bn,{children:[(0,z.jsx)(h,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,z.jsx)(S,{}),n===`ai-agents`&&i&&(0,z.jsx)(M,{})]}),(0,z.jsx)(Vn,{children:(()=>{switch(o){case`welcome`:return(0,z.jsx)(se,{onComplete:E,onSkip:te},c);case`post-trial`:return(0,z.jsx)(Pn,{},c);default:return(0,z.jsx)(Zt,{dropInKey:f,topSectionReady:ee,firstSlotRef:C,welcomeActive:u},c)}})()})]}),(0,z.jsx)(P,{current:o,onSelect:T}),u&&(0,z.jsx)(re,{onClose:D,onComplete:O,cardRef:x,doneCard:Xt,doneWidth:732}),m&&(0,z.jsx)(A,{source:m.source,target:m.target,onDone:k,children:(0,z.jsx)(Xt,{})})]})]})}(0,me.createRoot)(document.getElementById(`root`)).render((0,z.jsx)(L.StrictMode,{children:(0,z.jsx)(Hn,{})}));