import{A as e,C as t,D as n,O as r,S as i,a,v as o,w as s,x as c,y as l}from"./StyledButton-DxG7bmeN.js";import{i as u,t as d}from"./PrototypeToolsGate-BUbkcS7y.js";import{t as f}from"./ThemeProvider-xYsijWip.js";import{$ as p,I as m,L as h,Z as g,_,at as v,c as y,ct as b,g as x,h as S,i as ee,it as C,l as w,lt as T,m as te,nt as E,ot as D,p as ne,rt as O,s as k,st as re,t as A,u as j,ut as M,v as ie,x as N,y as ae,z as P}from"./LaunchpadMainContent-8KxoMv6N.js";import{t as F}from"./TrialWelcome-CL5MRUKN.js";import{o as I}from"./prototypeCatalog-DzbCuSpF.js";import{a as L,i as oe,n as se,o as R,r as ce,s as le,t as ue}from"./v2-launchpad-illustration-BCBFY068.js";var de=u(),z=e(r(),1),fe=e(n(),1),B=a(),V=l,H={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#eae9e8`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},U=`linear-gradient(-62.48deg, rgba(105, 140, 211, 0.16) 11.138%, rgba(255, 255, 255, 0.2) 69.862%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)`,W=`linear-gradient(to right, rgba(240, 243, 227, 0.55) 0%, rgba(240, 243, 227, 0.28) 45%, rgba(255, 255, 255, 0.92) 82%, #ffffff 100%)`,pe=`linear-gradient(168.38deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,me=`linear-gradient(168.38deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,G=`cubic-bezier(0.16, 1, 0.3, 1)`,K=`cubic-bezier(0.33, 0, 0.2, 1)`,q=360,J=720,he=1e3,ge=62,_e=38,ve=`100%`,ye=i`
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
    opacity: 1 !important;
  }
`,be=c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,xe=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Se=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ce=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,we=s.div`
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
`,Te=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Ee=s.section`
  margin-bottom: 40px;
`,De=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Oe=s(p)`
  width: 18px;
  height: 18px;
  color: ${H.accent};
  flex-shrink: 0;
`,ke=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Ae=s.button`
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
`;function je(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Me({children:e}){let t=je();return(0,B.jsx)(Ae,{type:`button`,onMouseMove:t,children:e})}var Ne=s.span`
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
`;function Pe({children:e,icon:t,...n}){let r=je();return(0,B.jsxs)(Ae,{type:`button`,onMouseMove:r,...n,children:[t&&(0,B.jsx)(Ne,{children:(0,B.jsx)(t,{"aria-hidden":`true`})}),e]})}var Fe=s.button`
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
`;function Ie({children:e,icon:t,...n}){return(0,B.jsxs)(Fe,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,B.jsx)(t,{"aria-hidden":`true`}),e]})}var Le=s.div`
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
`,Re=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ze=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Be=s.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ve=s.div`
  height: 100%;
  background: ${H.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,He=s(M)`
  && {
    margin: 0;
    color: ${H.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Ue=s.div`
  position: relative;
  display: flex;
  /* Accordion list sets card height; visual pane is absolutely positioned to match. */
  align-items: flex-start;
  border: 1px solid ${H.cardBorder};
  border-radius: 8px;
  /* Figma 945:80047 — blue tint lives on the card; open row + visual pane stay transparent. */
  background: ${({$cardBg:e})=>e??V.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: stretch;
  }
`,We=s.div`
  display: flex;
  flex-direction: column;
  /* Fixed share — IllustrationPane is out of flow, so flex-grow must not expand this column. */
  flex: 0 0 ${ge}%;
  width: ${ge}%;
  min-width: 0;
  position: relative;
  z-index: 1;

  @media (max-width: 1024px) {
    flex: 1 1 auto;
    width: 100%;
  }
`,Ge=s.div`
  position: absolute;
  left: 0;
  width: ${ve};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?W:U};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${q}ms ${G},
    height ${q}ms ${G};

  ${({$wiping:e})=>e&&t`
      animation: ${xe} ${J}ms ${K} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Ke=s.div`
  position: absolute;
  left: 2px;
  top: 0;
  bottom: 0;
  width: 4px;
  background: ${({$done:e})=>e?H.successFg:H.blue600};
  z-index: 3;
  pointer-events: none;
`,qe=s.div`
  display: flex;
  flex-direction: column;
  gap: ${({$open:e})=>e?`12px`:`0`};
  position: relative;
  overflow: hidden;
  padding: 20px;
  /* Closed-not-done rows mask the card gradient with solid white (Figma 945:80087). */
  background: ${({$open:e,$done:t})=>e||t?`transparent`:V.white};

  /* Done — green gradient (closed-done + wipe-in animation). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: ${({$open:e,$wiping:t})=>e||t?me:pe};
    clip-path: inset(0 0 0 100%);
    opacity: ${({$done:e,$wiping:t,$open:n})=>t||e&&!n?1:0};
    pointer-events: none;
  }

  ${({$wiping:e})=>e&&t`
      &::before {
        animation: ${be} ${J}ms ${K} forwards;
      }
    `}

  ${({$done:e,$wiping:n,$open:r})=>e&&!n&&!r&&t`
      &::before {
        clip-path: inset(0 0 0 0);
      }
    `}

  /* Keep accent bar out of flex flow — otherwise open-row gap applies above the header. */
  & > *:not([data-open-accent-bar]) {
    position: relative;
    z-index: 2;
  }

  opacity: ${({$hidden:e})=>+!e};

  & + & {
    border-top: 1px solid ${H.cardBorder};
  }

  /* Closed rows — divider between the task list and visual pane. */
  ${({$open:e})=>!e&&t`
      border-right: 1px solid ${H.cardBorder};
    `}

  ${({$open:e})=>e&&t`
      z-index: 1;
    `}

  @media (max-width: 1024px) {
    border-right: none;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none !important;
    }

    &::before {
      clip-path: inset(0 0 0 0);
    }
  }
`,Je=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${q}ms ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ye=s.div`
  overflow: hidden;
  min-height: 0;
`,Xe=s.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  animation: ${Se} ${q}ms ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ze=s.span`
  display: inline-flex;
  transition: transform ${q}ms ${G};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Qe=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,$e=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
  pointer-events: none;
`,et=s.div`
  display: flex;
  align-items: center;
  gap: ${({$done:e})=>e?`2px`:`8px`};
  flex-shrink: 0;
`,tt=s.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${H.emphasis};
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
    color: ${V.grey[600]};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,nt=s.span`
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
  animation: ${Ce} 0.32s ${G} both;

  svg {
    width: 16px;
    height: 16px;
    color: ${H.successFg};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,rt=s.span`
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
`,it=s.button`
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
`,at=s(it)`
  height: 40px;
  padding: 10px 16px;
  background: ${H.emphasis};
  color: ${V.white};
`,ot=s(it)`
  background: transparent;
  color: ${H.emphasis};
`,st=s.button`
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
`,ct=s.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,lt=s.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
  white-space: nowrap;
`,ut=s.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${H.eyebrowFg};
  white-space: nowrap;
`,dt=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ft=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,pt=s.div`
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
          ${ft} 0.22s ease-in both
        `:t`
          ${dt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,mt=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${H.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,ht=s.div`
  flex: 1 1 0;
  min-width: 0;
`,gt=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${H.successFg};
`,_t=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${H.emphasis};
`,vt=s.button`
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
`,yt=3200,bt=220;function xt({onDismiss:e}){let[t,n]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),yt);return()=>window.clearTimeout(e)},[]),(0,z.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,bt);return()=>window.clearTimeout(n)},[t,e]),(0,B.jsxs)(pt,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,B.jsx)(mt,{"aria-hidden":`true`,children:(0,B.jsx)(m,{})}),(0,B.jsxs)(ht,{children:[(0,B.jsx)(gt,{children:`Copied email to clipboard`}),(0,B.jsx)(_t,{children:`Send an email to see how your support is shaping up`})]}),(0,B.jsx)(vt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,B.jsx)(P,{})})]})}var St={primary:at,basic:ot};function Ct(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,B.jsx)(Ie,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,B.jsx)(Pe,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,B.jsxs)(st,{type:`button`,onClick:e.onClick,...t,children:[(0,B.jsx)(se,{"aria-hidden":`true`}),(0,B.jsxs)(ct,{children:[(0,B.jsx)(lt,{children:e.label}),(0,B.jsx)(ut,{children:e.sublabel})]})]},e.label);let n=St[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,B.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,B.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,B.jsx)(i,{"aria-hidden":`true`})]},e.label)}var Y=(0,z.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],onToggle:c,onToggleDone:l},u){let d=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),c())},f=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},p=(0,B.jsxs)($e,{"data-accordion-chrome":!0,children:[(0,B.jsx)(T,{isBold:t,style:{margin:0,color:H.defaultFg,...t?{}:{fontWeight:400}},children:a}),t&&(0,B.jsx)(M,{style:{margin:0,color:H.descFg,fontSize:`12px`,lineHeight:`16px`,letterSpacing:`-0.0004px`},children:o})]});return(0,B.jsxs)(qe,{ref:u,"data-v2-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,B.jsx)(Ke,{$done:n,"data-open-accent-bar":!0,"aria-hidden":`true`}),(0,B.jsxs)(Qe,{"data-accordion-chrome":!0,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:c,onKeyDown:t?void 0:d,"aria-expanded":t?void 0:!1,children:[p,(0,B.jsxs)(et,{$done:n,"data-accordion-chrome":!0,children:[t&&!n&&(0,B.jsxs)(tt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l(e)},onKeyDown:e=>f(e,e=>l(e)),"aria-label":`Mark as done`,children:[(0,B.jsx)(ce,{"aria-hidden":`true`}),`Mark as done`]}),n&&(0,B.jsx)(nt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l(e)},onKeyDown:e=>f(e,e=>l(e)),"aria-label":`Mark as not done`,children:(0,B.jsx)(h,{"aria-hidden":`true`})}),(0,B.jsx)(rt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),c()},onKeyDown:e=>f(e,()=>c()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,B.jsx)(Ze,{$open:t,"aria-hidden":`true`,children:(0,B.jsx)(E,{})})})]})]}),(0,B.jsx)(Je,{$open:t,children:(0,B.jsx)(Ye,{children:t&&s.length>0&&(0,B.jsx)(Xe,{children:s.map(e=>Ct(e))})})})]})}),wt=s.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${_e}%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  z-index: 1;
  pointer-events: none;
  background: transparent;
  border-top: 1px solid #e9ebed;
  border-right: 1px solid #e9ebed;
  border-bottom: 1px solid #e9ebed;
  border-radius: 0 8px 8px 0;
  box-sizing: border-box;
  overflow: hidden;

  img {
    display: block;
    max-height: 100%;
    max-width: ${({$knowledgeVisual:e})=>e?`200px`:`250px`};
    width: auto;
    height: auto;
    object-fit: contain;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    position: static;
    width: 100%;
    padding: 24px;
    pointer-events: auto;

    img {
      max-width: min(420px, 100%);
    }
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Tt=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],X={"ai-agent":y,knowledge:j,default:ue},Et={"ai-agent":k,knowledge:w},Z=`support@joescoffee.zendesk.com`,Q=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent questions`,icon:le,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:R,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:L,variant:`primary`},{label:`Share support email`,sublabel:Z,variant:`share-email`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,actions:[{label:`What can admin copilot do?`,icon:p,variant:`copilot-prompt`},{label:`See Agent copilot on a ticket`,iconEnd:g,variant:`basic`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:oe,variant:`primary`}]}],$=Q.length;function Dt(){let e=Q[0];return(0,B.jsx)(Y,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:e.description,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Ot({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,z.useRef)(e).current,a=r&&!i,[o,s]=(0,z.useState)(Q[0].id),[c,l]=(0,z.useState)({}),[u,d]=(0,z.useState)(null),[f,p]=(0,z.useState)(null),[m,h]=(0,z.useState)(!1),g=(0,z.useRef)(c),v=(0,z.useRef)(0),y=(0,z.useRef)(null),[C,w]=(0,z.useState)(null),E=(0,z.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),D=(0,z.useCallback)(()=>{let e=y.current;if(!e||!o){w(null);return}let t=e.querySelector(`[data-v2-accordion-item][data-task-id="${o}"]`);if(!t){w(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();w({top:r.top-n.top,height:r.height})},[o]);(0,z.useEffect)(()=>{g.current=c},[c]),(0,z.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,z.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),J);return()=>window.clearTimeout(e)},[u]),(0,z.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let O=e=>{s(t=>t===e?null:e)},k=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(v.current),d(null),l(t=>({...t,[e]:!1}));return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=g.current,n=Q.findIndex(t=>t.id===e),r=[...Q.slice(n+1),...Q.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},he)},A=Q.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),j=A===$,[N,P]=(0,z.useState)(null),[F,I]=(0,z.useState)(!1),L=(0,z.useRef)(!1);(0,z.useEffect)(()=>{j&&!L.current&&(L.current=!0,P(`nice-work`))},[j]),(0,z.useEffect)(()=>{D();let e=y.current;if(!e)return;let t=o?e.querySelector(`[data-v2-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(D);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,D);let r=window.setTimeout(D,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,D),window.clearTimeout(r)}},[o,D,i,t,u]);let oe=(0,z.useCallback)(async()=>{try{await navigator.clipboard.writeText(Z)}catch{let e=document.createElement(`textarea`);e.value=Z,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),se=(0,z.useCallback)(()=>h(!1),[]),R=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent questions`?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:oe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),ce=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,B.jsx)(Y,{taskId:e.id,open:!a&&o===e.id,done:!1,wiping:!1,title:e.title,description:e.description,actions:R(e),onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id);if(s&&i)return(0,B.jsx)(Y,{taskId:e.id,ref:n,hidden:!t,open:!1,done:!0,wiping:!1,title:e.title,description:e.description,actions:R(e),onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id);let l=!a&&o===e.id,d=!!c[e.id];return(0,B.jsx)(Y,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:e.description,actions:R(e),onToggle:()=>O(e.id),onToggleDone:t=>k(e.id,t)},e.id)};return F?(0,B.jsx)(ee,{}):(0,B.jsxs)(we,{"aria-label":`Launchpad`,children:[(0,B.jsx)(ye,{}),(0,B.jsxs)(Te,{children:[(0,B.jsx)(M,{style:{margin:0,color:H.eyebrowFg},children:`Launchpad`}),(0,B.jsx)(re,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:H.defaultFg},children:`Get to know Zendesk`})]}),(0,B.jsxs)(Ee,{children:[(0,B.jsxs)(De,{children:[(0,B.jsx)(b,{style:{margin:0,color:H.defaultFg},children:`Get help from admin copilot`}),(0,B.jsx)(Oe,{"aria-hidden":`true`})]}),(0,B.jsx)(ke,{children:Tt.map(e=>(0,B.jsx)(Me,{children:e},e))})]}),(0,B.jsxs)(`section`,{children:[(0,B.jsxs)(Le,{children:[(0,B.jsxs)(Re,{children:[(0,B.jsx)(b,{tag:`h2`,style:{margin:0,color:H.defaultFg},children:`Set up your trial essentials`}),(0,B.jsx)(T,{style:{margin:0,color:H.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,B.jsxs)(ze,{children:[(0,B.jsxs)(He,{children:[A,` of `,$,` completed`]}),(0,B.jsx)(Be,{children:(0,B.jsx)(Ve,{style:{width:`${A/$*100}%`}})})]})]}),(0,B.jsxs)(Ue,{ref:y,$cardBg:o?E(o)&&u!==o?W:U:V.white,children:[C&&u===o&&(0,B.jsx)(Ge,{$top:C.top,$height:C.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,B.jsx)(We,{"data-v2-accordion":!0,children:Q.map(e=>ce(e))}),(0,B.jsx)(wt,{$knowledgeVisual:o===`knowledge`,children:(0,B.jsx)(`img`,{src:X[o]||X.default,alt:Et[o]??``},o===`ai-agent`?`ai-agent-animation`:o===`knowledge`?`knowledge-bubbles-animation`:o??`default`)})]})]}),f===`articles`&&(0,B.jsx)(ae,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,B.jsx)(ne,{onClose:()=>p(null)}),f===`ask-agent`&&(0,B.jsx)(te,{onClose:()=>p(null)}),f===`connect-email`&&(0,B.jsx)(x,{onClose:()=>p(null)}),f===`invite-team`&&(0,B.jsx)(_,{onClose:()=>p(null)}),N===`nice-work`&&(0,B.jsx)(S,{onKeepGoing:()=>P(`plans`),onClose:()=>P(null)}),N===`plans`&&(0,B.jsx)(ie,{onNotNow:()=>I(!0),onClose:()=>P(null)}),m&&(0,fe.createPortal)((0,B.jsx)(xt,{onDismiss:se}),document.body)]})}var kt={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function At(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var jt=i`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Mt=s.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,Nt=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Pt=s.div`
  display: flex;
`,Ft=s.main`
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
`;function It(){let[e,t]=(0,z.useState)(0),[n,r]=(0,z.useState)(`admin-center`),[i,a]=(0,z.useState)(!1),[o,s]=I(`welcome`),[c,l]=(0,z.useState)(0),[u,d]=(0,z.useState)(!1),[p,m]=(0,z.useState)(0),[h,g]=(0,z.useState)(null),[_,y]=(0,z.useState)(!0),[b,x]=(0,z.useState)(!1),S=(0,z.useRef)(null),w=(0,z.useRef)(null),T=e=>{r(e),t(0),a(!1)},te=()=>{d(!1),s(`launchpad`),l(e=>e+1)},E=()=>{s(`launchpad`),d(!0)},ne=()=>{d(!1)},k=()=>{m(e=>e+1),y(!1),x(!0)};(0,z.useLayoutEffect)(()=>{if(!b)return;x(!1);let e=S.current,t=w.current;if(!e||!t||At()){d(!1),y(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),d(!1)},[b]);let re=(0,z.useCallback)(()=>{g(null),y(!0)},[]);return(0,B.jsxs)(f,{theme:kt,children:[(0,B.jsx)(jt,{}),(0,B.jsxs)(Mt,{children:[(0,B.jsx)(D,{currentProduct:n,onProductChange:T}),(0,B.jsxs)(Nt,{children:[(0,B.jsxs)(Pt,{children:[(0,B.jsx)(O,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,B.jsx)(C,{}),n===`ai-agents`&&i&&(0,B.jsx)(v,{})]}),(0,B.jsx)(Ft,{children:(()=>{switch(o){case`welcome`:return(0,B.jsx)(F,{onComplete:E,onSkip:te},c);case`post-trial`:return(0,B.jsx)(ee,{},c);default:return(0,B.jsx)(Ot,{dropInKey:p,topSectionReady:_,firstSlotRef:w,welcomeActive:u},c)}})()})]}),u&&(0,B.jsx)(N,{onClose:ne,onComplete:k,cardRef:S,doneCard:Dt,doneWidth:720}),h&&(0,B.jsx)(A,{source:h.source,target:h.target,onDone:re,children:(0,B.jsx)(Dt,{})})]})]})}(0,de.createRoot)(document.getElementById(`root`)).render((0,B.jsxs)(z.StrictMode,{children:[(0,B.jsx)(It,{}),(0,B.jsx)(d,{})]}));