import{A as e,C as t,D as n,O as r,S as i,a,v as o,w as s,x as c,y as l}from"./StyledButton-DxG7bmeN.js";import{i as u,t as d}from"./PrototypeToolsGate-TZPBTsuD.js";import{t as f}from"./ThemeProvider-xYsijWip.js";import{$ as p,I as m,L as h,Z as g,_ as ee,at as _,b as v,c as y,ct as b,g as x,it as S,l as C,lt as w,m as T,nt as E,o as D,ot as O,p as k,r as A,rt as j,s as te,st as ne,t as re,u as M,ut as N,v as ie,x as ae,y as oe,z as P}from"./LaunchpadMainContent-BggdCSsD.js";import{t as se}from"./TrialWelcome-C6Oo99Ss.js";import{o as F}from"./prototypeCatalog-DzbCuSpF.js";import{a as I,i as ce,n as le,o as ue,r as de,s as fe,t as pe}from"./v2-launchpad-illustration-BCBFY068.js";var L=e(r(),1),me=e(n(),1),R=u(),he=``+new URL(`v4-idle-visual-CwO3gaJs.png`,import.meta.url).href,z=a(),B=l,V={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},H=B.white,ge=B.white,_e=B.white,ve=B.white,U=`cubic-bezier(0.16, 1, 0.3, 1)`,ye=`cubic-bezier(0.33, 0, 0.2, 1)`,W=360,G=720,be=1e3,K=40,xe=36,Se=`100%`,Ce=i`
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
`,we=c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,Te=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Ee=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,De=560,Oe=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ke=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ae=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,je=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Me=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Ne=s.div`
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
`,Pe=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Fe=s.section`
  margin-bottom: 40px;
`,Ie=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Le=s(p)`
  width: 18px;
  height: 18px;
  color: ${V.accent};
  flex-shrink: 0;
`,Re=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ze=s.button`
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
`;function Be(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Ve({children:e}){let t=Be();return(0,z.jsx)(ze,{type:`button`,onMouseMove:t,children:e})}var He=s.span`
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
`;function Ue({children:e,icon:t,...n}){let r=Be();return(0,z.jsxs)(ze,{type:`button`,onMouseMove:r,...n,children:[t&&(0,z.jsx)(He,{children:(0,z.jsx)(t,{"aria-hidden":`true`})}),e]})}var We=s.button`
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
`;function Ge({children:e,icon:t,...n}){return(0,z.jsxs)(We,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,z.jsx)(t,{"aria-hidden":`true`}),e]})}var Ke=s.div`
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
`,qe=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Je=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Ye=s.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Xe=s.div`
  height: 100%;
  background: ${V.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ze=s(N)`
  && {
    margin: 0;
    color: ${V.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Qe=s.div`
  display: flex;
  align-items: stretch;
  gap: ${K}px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 24px;
  }
`,$e=s.div`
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
`,et=s.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  z-index: 1;
`,tt=s.div`
  position: absolute;
  left: 0;
  width: ${Se};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?ge:H};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${W}ms ${U},
    height ${W}ms ${U};

  ${({$wiping:e})=>e&&t`
      animation: ${Te} ${G}ms ${ye} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,nt=s.div`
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
    background: ${({$open:e,$wiping:t})=>e||t?ve:_e};
    clip-path: inset(0 0 0 100%);
    opacity: ${({$done:e,$wiping:t,$open:n})=>t||e&&!n?1:0};
    pointer-events: none;
  }

  ${({$wiping:e})=>e&&t`
      &::before {
        animation: ${we} ${G}ms ${ye} forwards;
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
`,rt=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${W}ms ${U};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,it=s.div`
  overflow: hidden;
  min-height: 0;
`,at=s.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  animation: ${Ee} ${W}ms ${U} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ot=s.span`
  display: inline-flex;
  transition: transform ${W}ms ${U};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,st=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,ct=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
  pointer-events: none;
`,lt=s.div`
  display: flex;
  align-items: center;
  gap: ${({$open:e,$done:t})=>e||t?`2px`:`8px`};
  flex-shrink: 0;
`,ut=s.span`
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
`,dt=s.span`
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
  animation: ${Me} 0.32s ${U} both;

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
`,ft=s.span`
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
`,Ot=3200,kt=220;function At({onDismiss:e}){let[t,n]=(0,L.useState)(!1);return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Ot);return()=>window.clearTimeout(e)},[]),(0,L.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,kt);return()=>window.clearTimeout(n)},[t,e]),(0,z.jsxs)(St,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,z.jsx)(Ct,{"aria-hidden":`true`,children:(0,z.jsx)(m,{})}),(0,z.jsxs)(wt,{children:[(0,z.jsx)(Tt,{children:`Copied email to clipboard`}),(0,z.jsx)(Et,{children:`Send an email to see how your support is shaping up`})]}),(0,z.jsx)(Dt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,z.jsx)(P,{})})]})}var jt={primary:mt,basic:ht};function Mt(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,z.jsx)(Ge,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,z.jsx)(Ue,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,z.jsxs)(gt,{type:`button`,onClick:e.onClick,...t,children:[(0,z.jsx)(le,{"aria-hidden":`true`}),(0,z.jsxs)(_t,{children:[(0,z.jsx)(vt,{children:e.label}),(0,z.jsx)(yt,{children:e.sublabel})]})]},e.label);let n=jt[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,z.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,z.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,z.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Nt(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,z.jsxs)(Pt,{children:[t&&(0,z.jsxs)(Ft,{children:[(0,z.jsx)(It,{children:`For admins like you`}),Mt(t)]}),n&&(0,z.jsxs)(Ft,{children:[(0,z.jsx)(It,{children:`For your team`}),Mt(n)]})]})}var q=(0,L.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,z.jsxs)(ct,{"data-accordion-chrome":!0,children:[t?(0,z.jsx)(b,{isBold:!0,style:{margin:0,color:V.defaultFg,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,z.jsx)(w,{style:{margin:0,color:V.defaultFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,z.jsx)(N,{style:{margin:0,color:V.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,z.jsxs)(nt,{ref:d,"data-v4-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,z.jsxs)(st,{"data-accordion-chrome":!0,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[m,(0,z.jsxs)(lt,{$open:t,$done:n,"data-accordion-chrome":!0,children:[t&&!n&&(0,z.jsxs)(ut,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),u(e)},onKeyDown:e=>p(e,e=>u(e)),"aria-label":`Mark as done`,children:[(0,z.jsx)(de,{"aria-hidden":`true`}),`Mark as done`]}),n&&(0,z.jsx)(dt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),t?u(e):l()},onKeyDown:e=>p(e,e=>{t?u(e):l()}),"aria-label":t?`Mark as not done`:`Expand`,children:(0,z.jsx)(h,{"aria-hidden":`true`})}),(0,z.jsx)(ft,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,z.jsx)(ot,{$open:t,"aria-hidden":`true`,children:(0,z.jsx)(E,{})})})]})]}),(0,z.jsx)(rt,{$open:t,children:(0,z.jsx)(it,{children:t&&s.length>0&&(0,z.jsx)(at,{children:c===`copilot-columns`?Nt(s):s.map(e=>Mt(e))})})})]})}),Pt=s.div`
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
  flex: 0 0 calc((100% - ${K}px) * ${xe/100});
  width: calc((100% - ${K}px) * ${xe/100});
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
`,Rt=s.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${De}ms ${U}`:`none`};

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
  max-width: ${({$idleVisual:e,$knowledgeVisual:t})=>e?`min(100%, 420px)`:t?`200px`:`250px`};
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
`;function Vt(e,t){return e&&t?V.green100:V.blue200}var Ht=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ut={"ai-agent":y,knowledge:M,copilot:M,default:pe},Wt={"ai-agent":te,knowledge:C,copilot:C},J=`support@joescoffee.zendesk.com`,Y=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent customer questions`,icon:fe,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:ue,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:p,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:g,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:I,variant:`primary`},{label:`Share support email`,sublabel:J,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:ce,variant:`primary`}]}],Gt=Y.length;function Kt(e){return e?Y.findIndex(t=>t.id===e):-1}function qt(e){return e===`knowledge`||e===`copilot`}var X=`idle`;function Jt(e,t){return e&&t?t:X}function Yt(e){return e===X?he:Ut[e]||Ut.default}function Xt({taskId:e,active:t,done:n}){let r=Jt(t,e),i=(0,L.useRef)(r),a=(0,L.useRef)(!0),[o,s]=(0,L.useState)(!1),[c,l]=(0,L.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,L.useEffect)(()=>{s(!0)},[]),(0,L.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Kt(e===X?null:e),n=Kt(r===X?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===X});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},W);return()=>window.clearTimeout(s)},[r]);let u=Vt(t,n),d=c.incomingVisualKey??r,f=d===X,p=qt(d),m=c.direction>0?Oe:ke,h=c.direction>0?Ae:je;return(0,z.jsxs)(Lt,{"aria-hidden":`true`,children:[(0,z.jsx)(Rt,{$color:u,$animate:o}),(0,z.jsxs)(zt,{children:[c.outgoingVisualKey&&(0,z.jsx)(Bt,{$layered:!0,$idleVisual:c.outgoingVisualKey===X,$knowledgeVisual:qt(c.outgoingVisualKey),$animation:h,src:Yt(c.outgoingVisualKey),alt:``}),d&&(0,z.jsx)(Bt,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?m:void 0,src:Yt(d),alt:f?``:Wt[d]??``})]})]})}function Zt(){let e=Y[0];return(0,z.jsx)(q,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:e.description,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Qt({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,L.useRef)(e).current,a=r&&!i,[o,s]=(0,L.useState)(()=>r?null:Y[0].id),[c,l]=(0,L.useState)({}),[u,d]=(0,L.useState)(null),[f,p]=(0,L.useState)(null),[m,h]=(0,L.useState)(!1),g=(0,L.useRef)(c),_=(0,L.useRef)(0),y=(0,L.useRef)(null),[S,C]=(0,L.useState)(null),E=(0,L.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),D=(0,L.useCallback)(()=>{let e=y.current;if(!e||!o){C(null);return}let t=e.querySelector(`[data-v4-accordion-item][data-task-id="${o}"]`);if(!t){C(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();C({top:r.top-n.top,height:r.height})},[o]);(0,L.useEffect)(()=>{g.current=c},[c]),(0,L.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,L.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),G);return()=>window.clearTimeout(e)},[u]),(0,L.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let O=e=>{s(t=>t===e?null:e)},A=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=Y.findIndex(t=>t.id===e),r=[...Y.slice(n+1),...Y.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},be)},j=Y.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),te=j===Gt,[re,M]=(0,L.useState)(!1),[ae,P]=(0,L.useState)(!1),[se,F]=(0,L.useState)(!1),I=(0,L.useRef)(!1);(0,L.useEffect)(()=>{te&&!I.current&&(I.current=!0,M(!0))},[te]);let ce=(0,L.useCallback)(()=>{M(!1),P(!0)},[]),le=(0,L.useCallback)(()=>{M(!1),F(!0)},[]),ue=(0,L.useCallback)(()=>{P(!1),M(!0)},[]),de=(0,L.useCallback)(()=>{P(!1),F(!0)},[]);(0,L.useEffect)(()=>{D();let e=y.current;if(!e)return;let t=o?e.querySelector(`[data-v4-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(D);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,D);let r=window.setTimeout(D,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,D),window.clearTimeout(r)}},[o,D,i,t,u]);let fe=(0,L.useCallback)(async()=>{try{await navigator.clipboard.writeText(J)}catch{let e=document.createElement(`textarea`);e.value=J,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),pe=(0,L.useCallback)(()=>h(!1),[]),R=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent customer questions`?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:fe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),he=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,z.jsx)(q,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:e.description,actions:R(e),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>A(e.id,t)},e.id);if(s&&i)return(0,z.jsx)(q,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:e.description,actions:R(e),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>A(e.id,t)},e.id);let l=!a&&o===e.id,d=!!c[e.id];return(0,z.jsx)(q,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:e.description,actions:R(e),actionsLayout:e.layout,onToggle:()=>O(e.id),onToggleDone:t=>A(e.id,t)},e.id)},B=a&&o===`ai-agent`,H=B?`ai-agent`:o,ge=B||!a&&!!o,_e=B?!1:H?E(H):!1;return se?(0,z.jsx)(Fn,{}):(0,z.jsxs)(Ne,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Ce,{}),(0,z.jsxs)(Pe,{children:[(0,z.jsx)(N,{style:{margin:0,color:V.eyebrowFg},children:`Launchpad`}),(0,z.jsx)(ne,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:V.defaultFg},children:`Unlock the full potential of Zendesk`})]}),(0,z.jsxs)(Fe,{children:[(0,z.jsxs)(Ie,{children:[(0,z.jsx)(b,{style:{margin:0,color:V.defaultFg},children:`Get help from admin copilot`}),(0,z.jsx)(Le,{"aria-hidden":`true`})]}),(0,z.jsx)(Re,{children:Ht.map(e=>(0,z.jsx)(Ve,{children:e},e))})]}),(0,z.jsxs)(`section`,{children:[(0,z.jsxs)(Ke,{children:[(0,z.jsxs)(qe,{children:[(0,z.jsx)(b,{tag:`h2`,style:{margin:0,color:V.defaultFg},children:`Set up your trial essentials`}),(0,z.jsx)(w,{style:{margin:0,color:V.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,z.jsxs)(Je,{children:[(0,z.jsxs)(Ze,{children:[j,` of `,Gt,` completed`]}),(0,z.jsx)(Ye,{children:(0,z.jsx)(Xe,{style:{width:`${j/Gt*100}%`}})})]})]}),(0,z.jsxs)(Qe,{children:[(0,z.jsxs)($e,{ref:y,children:[S&&u===o&&(0,z.jsx)(tt,{$top:S.top,$height:S.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)(et,{"data-v4-accordion":!0,children:Y.map(e=>he(e))})]}),(0,z.jsx)(Xt,{taskId:H,active:ge,done:_e})]})]}),f===`articles`&&(0,z.jsx)(oe,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,z.jsx)(k,{onClose:()=>p(null)}),f===`ask-agent`&&(0,z.jsx)(T,{onClose:()=>p(null)}),f===`connect-email`&&(0,z.jsx)(x,{onClose:()=>p(null)}),f===`invite-team`&&(0,z.jsx)(ee,{onClose:()=>p(null)}),re&&!ae&&(0,z.jsx)(v,{onSeePlans:ce,onKeepExploring:le,onClose:()=>M(!1)}),ae&&(0,z.jsx)(ie,{onNotNow:de,onClose:ue}),m&&(0,me.createPortal)((0,z.jsx)(At,{onDismiss:pe}),document.body)]})}var $t=()=>Object.fromEntries(Y.map(e=>[e.id,!0]));function en(){let[e,t]=(0,L.useState)(null),[n,r]=(0,L.useState)($t),[i,a]=(0,L.useState)(null),[o,s]=(0,L.useState)(null),[c,l]=(0,L.useState)(!1),u=(0,L.useRef)(null),[d,f]=(0,L.useState)(null),p=(0,L.useCallback)(()=>{let t=u.current;if(!t||!e){f(null);return}let n=t.querySelector(`[data-v4-accordion-item][data-task-id="${e}"]`);if(!n){f(null);return}let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();f({top:i.top-r.top,height:i.height})},[e]);(0,L.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),G);return()=>window.clearTimeout(e)},[i]),(0,L.useEffect)(()=>{p();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v4-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(p);r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,p);let i=window.setTimeout(p,376);return()=>{r.disconnect(),window.removeEventListener(`resize`,p),window.clearTimeout(i)}},[e,p,i]);let m=e=>{t(t=>t===e?null:e)},h=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},g=(0,L.useCallback)(async()=>{try{await navigator.clipboard.writeText(J)}catch{let e=document.createElement(`textarea`);e.value=J,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),_=(0,L.useCallback)(()=>l(!1),[]),v=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent customer questions`?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:g}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Ce,{}),(0,z.jsxs)(Qe,{children:[(0,z.jsxs)($e,{ref:u,children:[d&&i===e&&(0,z.jsx)(tt,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,z.jsx)(et,{"data-v4-accordion":!0,children:Y.map(t=>(0,z.jsx)(q,{taskId:t.id,open:e===t.id,done:!!n[t.id],wiping:i===t.id,title:t.title,description:t.description,actions:v(t),actionsLayout:t.layout,onToggle:()=>m(t.id),onToggleDone:e=>h(t.id,e)},t.id))})]}),(0,z.jsx)(Xt,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,z.jsx)(oe,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,z.jsx)(k,{onClose:()=>s(null)}),o===`ask-agent`&&(0,z.jsx)(T,{onClose:()=>s(null)}),o===`connect-email`&&(0,z.jsx)(x,{onClose:()=>s(null)}),o===`invite-team`&&(0,z.jsx)(ee,{onClose:()=>s(null)}),c&&(0,me.createPortal)((0,z.jsx)(At,{onDismiss:_}),document.body)]})}var tn=l,Z={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,green100:`#eff9e6`,placeholderFg:`#eae9e8`},nn=1800,rn=110,an=`cubic-bezier(0.16, 1, 0.3, 1)`,on=40,sn=36,cn=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Q=s.section`
  animation: ${cn} 0.55s ${an} both;
  animation-delay: ${({$index:e=0})=>e*rn}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ln=s.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${tn.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,un=s.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,dn=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,fn=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,pn=s(p)`
  width: 20px;
  height: 20px;
  color: #8158b3;
  flex-shrink: 0;
`,mn=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,hn=s.button`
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
`,gn=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,_n=s.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${tn.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,vn=s.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,yn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,bn=s.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,xn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Sn=s.div`
  display: flex;
  border-bottom: 1px solid ${Z.cardBorder};
`,Cn=s.button`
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
`,wn=s.div`
  display: flex;
  align-items: stretch;
  gap: ${on}px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 24px;
  }
`,Tn=s.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Z.cardBorder};
  border-radius: 16px;
  background: ${tn.white};
  overflow: hidden;
`,En=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Z.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Dn=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,On=s(N)`
  && {
    margin: 0;
    color: ${Z.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,kn=s.button`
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
`,An=s.div`
  flex: 0 0 calc((100% - ${on}px) * ${sn/100});
  width: calc((100% - ${on}px) * ${sn/100});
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
`,jn=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],$=[`{More stuff}`,`Trial essentials`];$[0];var Mn=$[1],Nn=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Pn(){let[e,t]=(0,L.useState)($[0]);return(0,z.jsxs)(ln,{"aria-label":`Launchpad`,children:[(0,z.jsx)(Q,{$index:0,children:(0,z.jsxs)(dn,{children:[(0,z.jsx)(N,{style:{margin:0,color:Z.eyebrowFg},children:`Launchpad`}),(0,z.jsx)(ne,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:Z.defaultFg},children:`Unlock the full potential of Zendesk`})]})}),(0,z.jsxs)(un,{children:[(0,z.jsxs)(Q,{$index:1,children:[(0,z.jsxs)(fn,{children:[(0,z.jsx)(b,{style:{margin:0,color:Z.defaultFg},children:`Get help from admin copilot`}),(0,z.jsx)(pn,{"aria-hidden":`true`})]}),(0,z.jsx)(mn,{children:jn.map(e=>(0,z.jsx)(hn,{type:`button`,children:e},e))})]}),(0,z.jsx)(Q,{$index:2,children:(0,z.jsxs)(gn,{children:[(0,z.jsx)(b,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Team performance`}),(0,z.jsxs)(_n,{children:[(0,z.jsx)(vn,{children:(0,z.jsx)(D,{"aria-hidden":`true`})}),(0,z.jsxs)(yn,{children:[(0,z.jsx)(w,{isBold:!0,style:{margin:0,color:Z.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,z.jsx)(w,{style:{margin:0,color:Z.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,z.jsx)(Q,{$index:3,children:(0,z.jsxs)(gn,{children:[(0,z.jsx)(bn,{children:(0,z.jsxs)(xn,{children:[(0,z.jsx)(b,{tag:`h2`,style:{margin:0,color:Z.defaultFg},children:`Keep exploring`}),(0,z.jsx)(N,{style:{margin:0,color:Z.descFg},children:`Get the most out of your x-day trial`})]})}),(0,z.jsx)(Sn,{role:`tablist`,children:$.map(n=>(0,z.jsx)(Cn,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Mn?(0,z.jsx)(en,{}):(0,z.jsxs)(wn,{children:[(0,z.jsx)(Tn,{children:Nn.map(e=>(0,z.jsxs)(En,{children:[(0,z.jsxs)(Dn,{children:[(0,z.jsx)(w,{style:{margin:0,color:Z.defaultFg},children:e.title}),(0,z.jsx)(On,{children:e.subtitle})]}),(0,z.jsx)(kn,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,z.jsx)(E,{"aria-hidden":`true`})})]},e.id))}),(0,z.jsx)(An,{children:(0,z.jsx)(`img`,{src:M,alt:C})})]})]})})]})]})}function Fn(){let[e,t]=(0,L.useState)(!1);return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),nn);return()=>window.clearTimeout(e)},[]),e?(0,z.jsx)(Pn,{}):(0,z.jsx)(A,{})}var In={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Ln(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Rn=i`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,zn=s.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,Bn=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Vn=s.div`
  display: flex;
`,Hn=s.main`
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
`;function Un(){let[e,t]=(0,L.useState)(0),[n,r]=(0,L.useState)(`admin-center`),[i,a]=(0,L.useState)(!1),[o,s]=F(`welcome`),[c,l]=(0,L.useState)(0),[u,d]=(0,L.useState)(!1),[p,m]=(0,L.useState)(0),[h,g]=(0,L.useState)(null),[ee,v]=(0,L.useState)(!0),[y,b]=(0,L.useState)(!1),x=(0,L.useRef)(null),C=(0,L.useRef)(null),w=e=>{r(e),t(0),a(!1)},T=()=>{d(!1),s(`launchpad`),l(e=>e+1)},E=()=>{s(`launchpad`),d(!0)},D=()=>{d(!1)},k=()=>{m(e=>e+1),v(!1),b(!0)};(0,L.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=C.current;if(!e||!t||Ln()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),d(!1)},[y]);let A=(0,L.useCallback)(()=>{g(null),v(!0)},[]);return(0,z.jsxs)(f,{theme:In,children:[(0,z.jsx)(Rn,{}),(0,z.jsxs)(zn,{children:[(0,z.jsx)(O,{currentProduct:n,onProductChange:w}),(0,z.jsxs)(Bn,{children:[(0,z.jsxs)(Vn,{children:[(0,z.jsx)(j,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,z.jsx)(S,{}),n===`ai-agents`&&i&&(0,z.jsx)(_,{})]}),(0,z.jsx)(Hn,{children:(()=>{switch(o){case`welcome`:return(0,z.jsx)(se,{onComplete:E,onSkip:T},c);case`post-trial`:return(0,z.jsx)(Fn,{},c);default:return(0,z.jsx)(Qt,{dropInKey:p,topSectionReady:ee,firstSlotRef:C,welcomeActive:u},c)}})()})]}),u&&(0,z.jsx)(ae,{onClose:D,onComplete:k,cardRef:x,doneCard:Zt,doneWidth:732}),h&&(0,z.jsx)(re,{source:h.source,target:h.target,onDone:A,children:(0,z.jsx)(Zt,{})})]})]})}(0,R.createRoot)(document.getElementById(`root`)).render((0,z.jsxs)(L.StrictMode,{children:[(0,z.jsx)(Un,{}),(0,z.jsx)(d,{})]}));