import{C as e,D as t,E as n,S as r,_ as i,a,b as o,k as s,v as c,x as l}from"./StyledButton-BWdti6YB.js";import{a as u,t as d}from"./PrototypeToolsGate-D67Xtsp9.js";import{t as f}from"./ThemeProvider-BE3cjdb4.js";import{$ as p,C as m,R as h,S as g,V as _,X as v,at as y,b as ee,c as b,et as x,g as S,h as C,it as w,l as T,nt as E,o as D,ot as O,r as k,rt as A,s as j,st as M,t as N,tt as te,u as P,v as ne,x as re,y as ie,z as ae}from"./LaunchpadMainContent-ClyGOf4U.js";import{t as oe}from"./TrialWelcome-Gj4TE8Wg.js";import{o as se}from"./prototypeCatalog-DolyzOJ7.js";import{a as ce,i as le,n as ue,o as de,r as fe,s as F,t as I}from"./v2-launchpad-illustration-C9fGLhsP.js";import{t as pe}from"./v5-idle-visual-DkYGowGR.js";import{t as L}from"./v5-copilot-visual-hQyFJQPD.js";var R=u(),z=s(t(),1),me=s(n(),1),B=a(),V=c,H={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},he=V.white,ge=V.white,_e=V.white,ve=V.white,U=`cubic-bezier(0.16, 1, 0.3, 1)`,ye=`cubic-bezier(0.33, 0, 0.2, 1)`,W=360,G=720,be=1e3,xe=392,Se=`100%`,Ce=l`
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
`,we=o`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,Te=o`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Ee=o`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,De=560,Oe=o`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ke=o`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ae=o`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,je=o`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Me=o`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Ne=e.div`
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
`,Pe=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Fe=e.section`
  margin-bottom: 40px;
`,Ie=e.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Le=e(v)`
  width: 18px;
  height: 18px;
  color: ${H.accent};
  flex-shrink: 0;
`,Re=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ze=e.button`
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
`;function Be(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Ve({children:e}){let t=Be();return(0,B.jsx)(ze,{type:`button`,onMouseMove:t,children:e})}var He=e.span`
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
`;function Ue({children:e,icon:t,...n}){let r=Be();return(0,B.jsxs)(ze,{type:`button`,onMouseMove:r,...n,children:[t&&(0,B.jsx)(He,{children:(0,B.jsx)(t,{"aria-hidden":`true`})}),e]})}var We=e.button`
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
`;function Ge({children:e,icon:t,...n}){return(0,B.jsxs)(We,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,B.jsx)(t,{"aria-hidden":`true`}),e]})}var Ke=e.div`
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
`,qe=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Je=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Ye=e.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Xe=e.div`
  height: 100%;
  background: ${H.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ze=e(M)`
  && {
    margin: 0;
    color: ${H.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Qe=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${V.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,$e=e.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${H.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${V.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${H.cardBorder};
    border-bottom: none;
  }
`,et=e.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  z-index: 1;
`,tt=e.div`
  position: absolute;
  left: 0;
  width: ${Se};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?ge:he};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${W}ms ${U},
    height ${W}ms ${U};

  ${({$wiping:e})=>e&&r`
      animation: ${Te} ${G}ms ${ye} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,nt=e.div`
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
    ${({$open:e})=>e?H.inputBorder:H.cardBorder};
  background: ${V.white};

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

  ${({$wiping:e})=>e&&r`
      &::before {
        animation: ${we} ${G}ms ${ye} forwards;
      }
    `}

  ${({$done:e,$wiping:t,$open:n})=>e&&!t&&!n&&r`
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

  ${({$open:e})=>e&&r`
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
`,rt=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${W}ms ${U};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,it=e.div`
  overflow: hidden;
  min-height: 0;
`,at=e.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${Ee} ${W}ms ${U} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ot=e.span`
  display: inline-flex;
  transition: transform ${W}ms ${U};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,st=e.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&r`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,ct=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,lt=e.span`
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

  ${({$done:e})=>e&&r`
      animation: ${Me} 0.32s ${U} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,ut=e.span`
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
`,dt=e.button`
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
`,ft=e(dt)`
  height: 40px;
  padding: 10px 16px;
  background: ${H.emphasis};
  color: ${V.white};
`,pt=e(dt)`
  background: transparent;
  color: ${H.emphasis};
`,mt=e.button`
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
`,ht=e.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,gt=e.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
  white-space: nowrap;
`,_t=e.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${H.eyebrowFg};
  white-space: nowrap;
`,vt=o`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,yt=o`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,bt=e.div`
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
  animation: ${({$closing:e})=>e?r`
          ${yt} 0.22s ease-in both
        `:r`
          ${vt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xt=e.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${H.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,St=e.div`
  flex: 1 1 0;
  min-width: 0;
`,Ct=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${H.successFg};
`,wt=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
`,Tt=e.button`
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
`,Et=3200,Dt=220;function Ot({onDismiss:e}){let[t,n]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Et);return()=>window.clearTimeout(e)},[]),(0,z.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Dt);return()=>window.clearTimeout(n)},[t,e]),(0,B.jsxs)(bt,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,B.jsx)(xt,{"aria-hidden":`true`,children:(0,B.jsx)(h,{})}),(0,B.jsxs)(St,{children:[(0,B.jsx)(Ct,{children:`Copied email to clipboard`}),(0,B.jsx)(wt,{children:`Send an email to see how your support is shaping up`})]}),(0,B.jsx)(Tt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,B.jsx)(_,{})})]})}var kt={primary:ft,basic:pt};function At(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,B.jsx)(Ge,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,B.jsx)(Ue,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,B.jsxs)(mt,{type:`button`,onClick:e.onClick,...t,children:[(0,B.jsx)(ue,{"aria-hidden":`true`}),(0,B.jsxs)(ht,{children:[(0,B.jsx)(gt,{children:e.label}),(0,B.jsx)(_t,{children:e.sublabel})]})]},e.label);let n=kt[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,B.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,B.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,B.jsx)(i,{"aria-hidden":`true`})]},e.label)}function jt(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,B.jsxs)(Mt,{children:[t&&(0,B.jsxs)(Nt,{children:[(0,B.jsx)(Pt,{children:`For admins like you`}),At(t)]}),n&&(0,B.jsxs)(Nt,{children:[(0,B.jsx)(Pt,{children:`For your team`}),At(n)]})]})}var K=(0,z.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},m=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},h=(0,B.jsxs)(ct,{"data-accordion-chrome":!0,$open:t,children:[t?(0,B.jsx)(y,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,B.jsx)(O,{style:{margin:0,color:H.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,B.jsx)(M,{style:{margin:0,color:H.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,B.jsxs)(nt,{ref:d,"data-v5-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,B.jsxs)(st,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,B.jsx)(lt,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>m(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,B.jsx)(ae,{"aria-hidden":`true`}):(0,B.jsx)(fe,{"aria-hidden":`true`})}),h,(0,B.jsx)(ut,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>m(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,B.jsx)(ot,{$open:t,"aria-hidden":`true`,children:(0,B.jsx)(p,{})})})]}),(0,B.jsx)(rt,{$open:t,children:(0,B.jsx)(it,{children:t&&s.length>0&&(0,B.jsx)(at,{children:c===`copilot-columns`?jt(s):s.map(e=>At(e))})})})]})}),Mt=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Nt=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,Pt=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
`,Ft=e.div`
  position: relative;
  flex: 0 0 ${xe}px;
  width: ${xe}px;
  min-width: ${xe}px;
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
`,It=e.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${De}ms ${U}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Lt=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Rt=e.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?r`${e} ${W}ms ${U} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function zt(e,t){return e&&t?H.green100:H.blue200}var Bt=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Vt={"ai-agent":b,knowledge:P,copilot:L,default:I},Ht={"ai-agent":j,knowledge:T,copilot:`Copilot knowledge illustration`},q=`support@joescoffee.zendesk.com`;function Ut(e){return e?[{label:`Ask AI agent customer questions`,icon:F,variant:`primary`}]:[{label:`Create an AI agent`,icon:F,variant:`primary`}]}function Wt(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function J(e,t=!1){return e.id===`ai-agent`?Wt(t):e.description}var Y=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:F,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:de,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:ce,variant:`primary`},{label:`Share support email`,sublabel:q,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:le,variant:`primary`}]}],Gt=Y.length;function Kt(e){return e?Y.findIndex(t=>t.id===e):-1}function qt(e){return e===`knowledge`}function Jt(e){return e===`copilot`}var X=`idle`;function Yt(e,t){return e&&t?t:X}function Xt(e){return e===X?pe:Vt[e]||Vt.default}function Zt({taskId:e,active:t,done:n}){let r=Yt(t,e),i=(0,z.useRef)(r),a=(0,z.useRef)(!0),[o,s]=(0,z.useState)(!1),[c,l]=(0,z.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,z.useEffect)(()=>{s(!0)},[]),(0,z.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Kt(e===X?null:e),n=Kt(r===X?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===X});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},W);return()=>window.clearTimeout(s)},[r]);let u=zt(t,n),d=c.incomingVisualKey??r,f=d===X,p=qt(d),m=Jt(d),h=c.direction>0?Oe:ke,g=c.direction>0?Ae:je;return(0,B.jsxs)(Ft,{"aria-hidden":`true`,children:[(0,B.jsx)(It,{$color:u,$animate:o}),(0,B.jsxs)(Lt,{children:[c.outgoingVisualKey&&(0,B.jsx)(Rt,{$layered:!0,$idleVisual:c.outgoingVisualKey===X,$copilotVisual:Jt(c.outgoingVisualKey),$knowledgeVisual:qt(c.outgoingVisualKey),$animation:g,src:Xt(c.outgoingVisualKey),alt:``}),d&&(0,B.jsx)(Rt,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:Xt(d),alt:f?``:Ht[d]??``})]})]})}function Qt(){let e=Y[0];return(0,B.jsx)(K,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:J(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function $t({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,z.useRef)(e).current,a=r&&!i,[o,s]=(0,z.useState)(()=>r?null:Y[0].id),[c,l]=(0,z.useState)({}),[u,d]=(0,z.useState)(null),[f,p]=(0,z.useState)(null),[m,h]=(0,z.useState)(!1),_=(0,z.useRef)(c),v=(0,z.useRef)(0),b=(0,z.useRef)(null),[x,w]=(0,z.useState)(null),T=(0,z.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),E=(0,z.useCallback)(()=>{let e=b.current;if(!e||!o){w(null);return}let t=e.querySelector(`[data-v5-accordion-item][data-task-id="${o}"]`);if(!t){w(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();w({top:r.top-n.top,height:r.height})},[o]);(0,z.useEffect)(()=>{_.current=c},[c]),(0,z.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,z.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),G);return()=>window.clearTimeout(e)},[u]),(0,z.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let D=e=>{s(t=>t===e?null:e)},k=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(v.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=_.current,n=Y.findIndex(t=>t.id===e),r=[...Y.slice(n+1),...Y.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},be)},A=Y.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),j=A===Gt,[M,N]=(0,z.useState)(!1),[te,P]=(0,z.useState)(!1),[ae,oe]=(0,z.useState)(!1),se=(0,z.useRef)(!1);(0,z.useEffect)(()=>{j&&!se.current&&(se.current=!0,N(!0))},[j]);let ce=(0,z.useCallback)(()=>{N(!1),P(!0)},[]),le=(0,z.useCallback)(()=>{N(!1),oe(!0)},[]),ue=(0,z.useCallback)(()=>{P(!1),N(!0)},[]),de=(0,z.useCallback)(()=>{P(!1),oe(!0)},[]);(0,z.useEffect)(()=>{E();let e=b.current;if(!e)return;let t=o?e.querySelector(`[data-v5-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(E);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,E);let r=window.setTimeout(E,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,E),window.clearTimeout(r)}},[o,E,i,t,u]);let fe=(0,z.useCallback)(async()=>{try{await navigator.clipboard.writeText(q)}catch{let e=document.createElement(`textarea`);e.value=q,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),F=(0,z.useCallback)(()=>h(!1),[]),I=(e,t=!1)=>(e.id===`ai-agent`?Ut(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:fe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),pe=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,B.jsx)(K,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:J(e,!1),actions:I(e,!1),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>k(e.id,t)},e.id);if(s&&i)return(0,B.jsx)(K,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:J(e,!0),actions:I(e,!0),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>k(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?T(`ai-agent`):!!c[e.id];return(0,B.jsx)(K,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:J(e,d),actions:I(e,d),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>k(e.id,t)},e.id)},L=a&&o===`ai-agent`,R=L?`ai-agent`:o,V=L||!a&&!!o,he=L?!1:R?T(R):!1;return ae?(0,B.jsx)(jn,{}):(0,B.jsxs)(Ne,{"aria-label":`Launchpad`,children:[(0,B.jsx)(Ce,{}),(0,B.jsx)(rn,{}),(0,B.jsx)(an,{}),(0,B.jsxs)(`section`,{children:[(0,B.jsxs)(Ke,{children:[(0,B.jsxs)(qe,{children:[(0,B.jsx)(y,{tag:`h2`,style:{margin:0,color:H.defaultFg},children:`Set up your trial essentials`}),(0,B.jsx)(O,{style:{margin:0,color:H.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,B.jsxs)(Je,{children:[(0,B.jsxs)(Ze,{children:[A,` of `,Gt,` completed`]}),(0,B.jsx)(Ye,{children:(0,B.jsx)(Xe,{style:{width:`${A/Gt*100}%`}})})]})]}),(0,B.jsxs)(Qe,{children:[(0,B.jsxs)($e,{ref:b,children:[x&&u===o&&(0,B.jsx)(tt,{$top:x.top,$height:x.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,B.jsx)(et,{"data-v5-accordion":!0,children:Y.map(e=>pe(e))})]}),(0,B.jsx)(Zt,{taskId:R,active:V,done:he})]})]}),f===`articles`&&(0,B.jsx)(re,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,B.jsx)(C,{onClose:()=>p(null)}),f===`ask-agent`&&(0,B.jsx)(S,{onClose:()=>p(null)}),f===`connect-email`&&(0,B.jsx)(ne,{onClose:()=>p(null)}),f===`invite-team`&&(0,B.jsx)(ie,{onClose:()=>p(null)}),M&&!te&&(0,B.jsx)(g,{onSeePlans:ce,onKeepExploring:le,onClose:()=>N(!1)}),te&&(0,B.jsx)(ee,{onNotNow:de,onClose:ue}),m&&(0,me.createPortal)((0,B.jsx)(Ot,{onDismiss:F}),document.body)]})}var en=()=>Object.fromEntries(Y.map(e=>[e.id,!0]));function tn(){let[e,t]=(0,z.useState)(null),[n,r]=(0,z.useState)(en),[i,a]=(0,z.useState)(null),[o,s]=(0,z.useState)(null),[c,l]=(0,z.useState)(!1),u=(0,z.useRef)(null),[d,f]=(0,z.useState)(null),p=(0,z.useCallback)(()=>{let t=u.current;if(!t||!e){f(null);return}let n=t.querySelector(`[data-v5-accordion-item][data-task-id="${e}"]`);if(!n){f(null);return}let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();f({top:i.top-r.top,height:i.height})},[e]);(0,z.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),G);return()=>window.clearTimeout(e)},[i]),(0,z.useEffect)(()=>{p();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v5-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(p);r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,p);let i=window.setTimeout(p,376);return()=>{r.disconnect(),window.removeEventListener(`resize`,p),window.clearTimeout(i)}},[e,p,i]);let m=e=>{t(t=>t===e?null:e)},h=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},g=(0,z.useCallback)(async()=>{try{await navigator.clipboard.writeText(q)}catch{let e=document.createElement(`textarea`);e.value=q,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),_=(0,z.useCallback)(()=>l(!1),[]),v=(e,t=!1)=>(e.id===`ai-agent`?Ut(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:g}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Ce,{}),(0,B.jsxs)(Qe,{children:[(0,B.jsxs)($e,{ref:u,children:[d&&i===e&&(0,B.jsx)(tt,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,B.jsx)(et,{"data-v5-accordion":!0,children:Y.map(t=>{let r=!!n[t.id];return(0,B.jsx)(K,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:J(t,r),actions:v(t,r),actionsLayout:t.layout,onToggle:()=>m(t.id),onToggleDone:e=>h(t.id,e)},t.id)})})]}),(0,B.jsx)(Zt,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,B.jsx)(re,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,B.jsx)(C,{onClose:()=>s(null)}),o===`ask-agent`&&(0,B.jsx)(S,{onClose:()=>s(null)}),o===`connect-email`&&(0,B.jsx)(ne,{onClose:()=>s(null)}),o===`invite-team`&&(0,B.jsx)(ie,{onClose:()=>s(null)}),c&&(0,me.createPortal)((0,B.jsx)(Ot,{onDismiss:_}),document.body)]})}var nn=Ne;function rn(){return(0,B.jsxs)(Pe,{children:[(0,B.jsx)(M,{style:{margin:0,color:H.eyebrowFg},children:`Launchpad`}),(0,B.jsx)(w,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:H.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function an(){return(0,B.jsxs)(Fe,{children:[(0,B.jsxs)(Ie,{children:[(0,B.jsx)(y,{style:{margin:0,color:H.defaultFg},children:`Get help from admin copilot`}),(0,B.jsx)(Le,{"aria-hidden":`true`})]}),(0,B.jsx)(Re,{children:Bt.map(e=>(0,B.jsx)(Ve,{children:e},e))})]})}var Z=c,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},on=1800,sn=110,cn=`cubic-bezier(0.16, 1, 0.3, 1)`,ln=392,un=o`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,$=e.section`
  animation: ${un} 0.55s ${cn} both;
  animation-delay: ${({$index:e=0})=>e*sn}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,dn=e.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,fn=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,pn=e.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${Z.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,mn=e.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,hn=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,gn=e.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,_n=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,vn=e.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,yn=e.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$active:e})=>e?Q.linkFg:Q.emphasis};
  cursor: pointer;
  border-bottom: 3px solid ${({$active:e})=>e?Q.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${Q.defaultFg};
  }
`,bn=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${Z.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,xn=e.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${Z.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,Sn=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Cn=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,wn=e(M)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Tn=e.button`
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
  color: ${Z.grey[600]};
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
`,En=e.div`
  flex: 0 0 ${ln}px;
  width: ${ln}px;
  min-width: ${ln}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${Q.green100};
  border: 1px solid ${Q.visualBorder};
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
    border-left: 1px solid ${Q.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Dn=[`{More stuff}`,`Trial essentials`];Dn[0];var On=Dn[1],kn=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function An(){let[e,t]=(0,z.useState)(Dn[0]);return(0,B.jsxs)(nn,{"aria-label":`Launchpad`,children:[(0,B.jsx)($,{$index:0,children:(0,B.jsx)(rn,{})}),(0,B.jsxs)(dn,{children:[(0,B.jsx)($,{$index:1,children:(0,B.jsx)(an,{})}),(0,B.jsx)($,{$index:2,children:(0,B.jsxs)(fn,{children:[(0,B.jsx)(y,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,B.jsxs)(pn,{children:[(0,B.jsx)(mn,{children:(0,B.jsx)(D,{"aria-hidden":`true`})}),(0,B.jsxs)(hn,{children:[(0,B.jsx)(O,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,B.jsx)(O,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,B.jsx)($,{$index:3,children:(0,B.jsxs)(fn,{children:[(0,B.jsx)(gn,{children:(0,B.jsxs)(_n,{children:[(0,B.jsx)(y,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,B.jsx)(M,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,B.jsx)(vn,{role:`tablist`,children:Dn.map(n=>(0,B.jsx)(yn,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===On?(0,B.jsx)(tn,{}):(0,B.jsxs)(bn,{children:[(0,B.jsx)(xn,{children:kn.map(e=>(0,B.jsxs)(Sn,{children:[(0,B.jsxs)(Cn,{children:[(0,B.jsx)(O,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,B.jsx)(wn,{children:e.subtitle})]}),(0,B.jsx)(Tn,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,B.jsx)(p,{"aria-hidden":`true`})})]},e.id))}),(0,B.jsx)(En,{"aria-hidden":`true`,children:(0,B.jsx)(`img`,{src:I,alt:``})})]})]})})]})]})}function jn(){let[e,t]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),on);return()=>window.clearTimeout(e)},[]),e?(0,B.jsx)(An,{}):(0,B.jsx)(k,{})}var Mn={...i,borderRadii:{...i.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Nn(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Pn=l`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Fn=e.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,In=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Ln=e.div`
  display: flex;
`,Rn=e.main`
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
`;function zn(){let[e,t]=(0,z.useState)(0),[n,r]=(0,z.useState)(`admin-center`),[i,a]=(0,z.useState)(!1),[o,s]=se(`welcome`),[c,l]=(0,z.useState)(0),[u,d]=(0,z.useState)(!1),[p,h]=(0,z.useState)(0),[g,_]=(0,z.useState)(null),[v,y]=(0,z.useState)(!0),[ee,b]=(0,z.useState)(!1),S=(0,z.useRef)(null),C=(0,z.useRef)(null),w=e=>{r(e),t(0),a(!1)},T=()=>{d(!1),s(`launchpad`),l(e=>e+1)},D=()=>{s(`launchpad`),d(!0)},O=()=>{d(!1)},k=()=>{h(e=>e+1),y(!1),b(!0)};(0,z.useLayoutEffect)(()=>{if(!ee)return;b(!1);let e=S.current,t=C.current;if(!e||!t||Nn()){d(!1),y(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),d(!1)},[ee]);let j=(0,z.useCallback)(()=>{_(null),y(!0)},[]);return(0,B.jsxs)(f,{theme:Mn,children:[(0,B.jsx)(Pn,{}),(0,B.jsxs)(Fn,{children:[(0,B.jsx)(A,{currentProduct:n,onProductChange:w}),(0,B.jsxs)(In,{children:[(0,B.jsxs)(Ln,{children:[(0,B.jsx)(x,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,B.jsx)(te,{}),n===`ai-agents`&&i&&(0,B.jsx)(E,{})]}),(0,B.jsx)(Rn,{children:(()=>{switch(o){case`welcome`:return(0,B.jsx)(oe,{onComplete:D,onSkip:T},c);case`post-trial`:return(0,B.jsx)(jn,{},c);default:return(0,B.jsx)($t,{dropInKey:p,topSectionReady:v,firstSlotRef:C,welcomeActive:u},c)}})()})]}),u&&(0,B.jsx)(m,{onClose:O,onComplete:k,cardRef:S,doneCard:Qt,doneWidth:732}),g&&(0,B.jsx)(N,{source:g.source,target:g.target,onDone:j,children:(0,B.jsx)(Qt,{})})]})]})}(0,R.createRoot)(document.getElementById(`root`)).render((0,B.jsxs)(z.StrictMode,{children:[(0,B.jsx)(zn,{}),(0,B.jsx)(d,{})]}));