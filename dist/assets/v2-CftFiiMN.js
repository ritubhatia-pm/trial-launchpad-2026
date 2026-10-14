import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,At as n,Bt as r,Ft as i,I as a,It as o,L as s,Nt as c,Pt as l,Vt as u,Z as d,_ as f,c as p,ct as m,dt as ee,ft as h,g,gt as _,h as v,ht as y,i as b,jt as x,l as S,lt as C,m as w,mt as T,p as te,pt as E,rt as D,s as O,t as k,u as A,ut as j,v as M,x as N,y as ne,z as P,zt as F}from"./LaunchpadMainContent-BKNojq0D.js";import{t as I}from"./ThemeProvider-FAVmpcBb.js";import{t as L}from"./PrototypeNav-UGyE8lzA.js";import{t as re}from"./TrialWelcome-CoXyzmzS.js";import{a as ie,i as R,n as ae,o as oe,r as z,s as se,t as ce}from"./v2-launchpad-illustration-B9im1KaH.js";var le=F(),B=e(u(),1),ue=e(r(),1),V=_(),H=x,U={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#eae9e8`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},W=`linear-gradient(-62.48deg, rgba(105, 140, 211, 0.16) 11.138%, rgba(255, 255, 255, 0.2) 69.862%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)`,G=`linear-gradient(to right, rgba(240, 243, 227, 0.55) 0%, rgba(240, 243, 227, 0.28) 45%, rgba(255, 255, 255, 0.92) 82%, #ffffff 100%)`,de=`linear-gradient(168.38deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,fe=`linear-gradient(168.38deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)`,K=`cubic-bezier(0.16, 1, 0.3, 1)`,pe=`cubic-bezier(0.33, 0, 0.2, 1)`,q=360,J=720,me=1e3,he=62,ge=38,_e=`100%`,ve=l`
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
`,ye=c`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`,be=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,xe=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Se=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Ce=o.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${H.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,we=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Te=o.section`
  margin-bottom: 40px;
`,Ee=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,De=o(t)`
  width: 18px;
  height: 18px;
  color: ${U.accent};
  flex-shrink: 0;
`,Oe=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ke=o.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${U.emphasis};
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
`;function Ae(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function je({children:e}){let t=Ae();return(0,V.jsx)(ke,{type:`button`,onMouseMove:t,children:e})}var Me=o.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${U.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function Ne({children:e,icon:t,...n}){let r=Ae();return(0,V.jsxs)(ke,{type:`button`,onMouseMove:r,...n,children:[t&&(0,V.jsx)(Me,{children:(0,V.jsx)(t,{"aria-hidden":`true`})}),e]})}var Pe=o.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${H.white};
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
`;function Fe({children:e,icon:t,...n}){return(0,V.jsxs)(Pe,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,V.jsx)(t,{"aria-hidden":`true`}),e]})}var Ie=o.div`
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
`,Le=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Re=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,ze=o.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Be=o.div`
  height: 100%;
  background: ${U.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ve=o(y)`
  && {
    margin: 0;
    color: ${U.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,He=o.div`
  position: relative;
  display: flex;
  /* Accordion list sets card height; visual pane is absolutely positioned to match. */
  align-items: flex-start;
  border: 1px solid ${U.cardBorder};
  border-radius: 8px;
  /* Figma 945:80047 — blue tint lives on the card; open row + visual pane stay transparent. */
  background: ${({$cardBg:e})=>e??H.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: stretch;
  }
`,Ue=o.div`
  display: flex;
  flex-direction: column;
  /* Fixed share — IllustrationPane is out of flow, so flex-grow must not expand this column. */
  flex: 0 0 ${he}%;
  width: ${he}%;
  min-width: 0;
  position: relative;
  z-index: 1;

  @media (max-width: 1024px) {
    flex: 1 1 auto;
    width: 100%;
  }
`,We=o.div`
  position: absolute;
  left: 0;
  width: ${_e};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?G:W};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${q}ms ${K},
    height ${q}ms ${K};

  ${({$wiping:e})=>e&&i`
      animation: ${be} ${J}ms ${pe} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Ge=o.div`
  position: absolute;
  left: 2px;
  top: 0;
  bottom: 0;
  width: 4px;
  background: ${({$done:e})=>e?U.successFg:U.blue600};
  z-index: 3;
  pointer-events: none;
`,Ke=o.div`
  display: flex;
  flex-direction: column;
  gap: ${({$open:e})=>e?`12px`:`0`};
  position: relative;
  overflow: hidden;
  padding: 20px;
  /* Closed-not-done rows mask the card gradient with solid white (Figma 945:80087). */
  background: ${({$open:e,$done:t})=>e||t?`transparent`:H.white};

  /* Done — green gradient (closed-done + wipe-in animation). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: ${({$open:e,$wiping:t})=>e||t?fe:de};
    clip-path: inset(0 0 0 100%);
    opacity: ${({$done:e,$wiping:t,$open:n})=>t||e&&!n?1:0};
    pointer-events: none;
  }

  ${({$wiping:e})=>e&&i`
      &::before {
        animation: ${ye} ${J}ms ${pe} forwards;
      }
    `}

  ${({$done:e,$wiping:t,$open:n})=>e&&!t&&!n&&i`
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
    border-top: 1px solid ${U.cardBorder};
  }

  /* Closed rows — divider between the task list and visual pane. */
  ${({$open:e})=>!e&&i`
      border-right: 1px solid ${U.cardBorder};
    `}

  ${({$open:e})=>e&&i`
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
`,qe=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${q}ms ${K};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Je=o.div`
  overflow: hidden;
  min-height: 0;
`,Ye=o.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  animation: ${xe} ${q}ms ${K} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xe=o.span`
  display: inline-flex;
  transition: transform ${q}ms ${K};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ze=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&i`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Qe=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
  pointer-events: none;
`,$e=o.div`
  display: flex;
  align-items: center;
  gap: ${({$done:e})=>e?`2px`:`8px`};
  flex-shrink: 0;
`,et=o.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${U.emphasis};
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
    color: ${H.grey[600]};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,tt=o.span`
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
  animation: ${Se} 0.32s ${K} both;

  svg {
    width: 16px;
    height: 16px;
    color: ${U.successFg};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,nt=o.span`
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
  color: ${H.grey[600]};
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
`,rt=o.button`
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
`,it=o(rt)`
  height: 40px;
  padding: 10px 16px;
  background: ${U.emphasis};
  color: ${H.white};
`,at=o(rt)`
  background: transparent;
  color: ${U.emphasis};
`,ot=o.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${H.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${U.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,st=o.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,ct=o.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${U.emphasis};
  white-space: nowrap;
`,lt=o.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${U.eyebrowFg};
  white-space: nowrap;
`,ut=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,dt=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,ft=o.div`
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
  background: ${H.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?i`
          ${dt} 0.22s ease-in both
        `:i`
          ${ut} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pt=o.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${U.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,mt=o.div`
  flex: 1 1 0;
  min-width: 0;
`,ht=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${U.successFg};
`,gt=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${U.emphasis};
`,_t=o.button`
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
  color: ${H.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,vt=3200,yt=220;function bt({onDismiss:e}){let[t,n]=(0,B.useState)(!1);return(0,B.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),vt);return()=>window.clearTimeout(e)},[]),(0,B.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,yt);return()=>window.clearTimeout(n)},[t,e]),(0,V.jsxs)(ft,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,V.jsx)(pt,{"aria-hidden":`true`,children:(0,V.jsx)(a,{})}),(0,V.jsxs)(mt,{children:[(0,V.jsx)(ht,{children:`Copied email to clipboard`}),(0,V.jsx)(gt,{children:`Send an email to see how your support is shaping up`})]}),(0,V.jsx)(_t,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,V.jsx)(P,{})})]})}var xt={primary:it,basic:at};function St(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,V.jsx)(Fe,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,V.jsx)(Ne,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,V.jsxs)(ot,{type:`button`,onClick:e.onClick,...t,children:[(0,V.jsx)(ae,{"aria-hidden":`true`}),(0,V.jsxs)(st,{children:[(0,V.jsx)(ct,{children:e.label}),(0,V.jsx)(lt,{children:e.sublabel})]})]},e.label);let n=xt[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,V.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,V.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,V.jsx)(i,{"aria-hidden":`true`})]},e.label)}var Y=(0,B.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:c=[],onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,V.jsxs)(Qe,{"data-accordion-chrome":!0,children:[(0,V.jsx)(T,{isBold:t,style:{margin:0,color:U.defaultFg,...t?{}:{fontWeight:400}},children:a}),t&&(0,V.jsx)(y,{style:{margin:0,color:U.descFg,fontSize:`12px`,lineHeight:`16px`,letterSpacing:`-0.0004px`},children:o})]});return(0,V.jsxs)(Ke,{ref:d,"data-v2-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,V.jsx)(Ge,{$done:n,"data-open-accent-bar":!0,"aria-hidden":`true`}),(0,V.jsxs)(Ze,{"data-accordion-chrome":!0,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[m,(0,V.jsxs)($e,{$done:n,"data-accordion-chrome":!0,children:[t&&!n&&(0,V.jsxs)(et,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),u(e)},onKeyDown:e=>p(e,e=>u(e)),"aria-label":`Mark as done`,children:[(0,V.jsx)(z,{"aria-hidden":`true`}),`Mark as done`]}),n&&(0,V.jsx)(tt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),u(e)},onKeyDown:e=>p(e,e=>u(e)),"aria-label":`Mark as not done`,children:(0,V.jsx)(s,{"aria-hidden":`true`})}),(0,V.jsx)(nt,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,V.jsx)(Xe,{$open:t,"aria-hidden":`true`,children:(0,V.jsx)(D,{})})})]})]}),(0,V.jsx)(qe,{$open:t,children:(0,V.jsx)(Je,{children:t&&c.length>0&&(0,V.jsx)(Ye,{children:c.map(e=>St(e))})})})]})}),Ct=o.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${ge}%;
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
`,wt=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Tt={"ai-agent":p,knowledge:A,default:ce},Et={"ai-agent":O,knowledge:S},X=`support@joescoffee.zendesk.com`,Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Ask your AI agent a few questions and see how it handles them.`,actions:[{label:`Ask AI agent questions`,icon:se,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:oe,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:ie,variant:`primary`},{label:`Share support email`,sublabel:X,variant:`share-email`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,actions:[{label:`What can admin copilot do?`,icon:t,variant:`copilot-prompt`},{label:`See Agent copilot on a ticket`,iconEnd:d,variant:`basic`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:R,variant:`primary`}]}],Q=Z.length;function $(){let e=Z[0];return(0,V.jsx)(Y,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:e.description,actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function Dt({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,B.useRef)(e).current,a=r&&!i,[o,s]=(0,B.useState)(Z[0].id),[c,l]=(0,B.useState)({}),[u,d]=(0,B.useState)(null),[p,m]=(0,B.useState)(null),[ee,_]=(0,B.useState)(!1),x=(0,B.useRef)(c),S=(0,B.useRef)(0),C=(0,B.useRef)(null),[D,O]=(0,B.useState)(null),k=(0,B.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),A=(0,B.useCallback)(()=>{let e=C.current;if(!e||!o){O(null);return}let t=e.querySelector(`[data-v2-accordion-item][data-task-id="${o}"]`);if(!t){O(null);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();O({top:r.top-n.top,height:r.height})},[o]);(0,B.useEffect)(()=>{x.current=c},[c]),(0,B.useEffect)(()=>()=>window.clearTimeout(S.current),[]),(0,B.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),J);return()=>window.clearTimeout(e)},[u]),(0,B.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let j=e=>{s(t=>t===e?null:e)},N=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(S.current),d(null),l(t=>({...t,[e]:!1}));return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(S.current),S.current=window.setTimeout(()=>{let t=x.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},me)},P=Z.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),F=P===Q,[I,L]=(0,B.useState)(null),[re,ie]=(0,B.useState)(!1),R=(0,B.useRef)(!1);(0,B.useEffect)(()=>{F&&!R.current&&(R.current=!0,L(`nice-work`))},[F]),(0,B.useEffect)(()=>{A();let e=C.current;if(!e)return;let t=o?e.querySelector(`[data-v2-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(A);n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,A);let r=window.setTimeout(A,376);return()=>{n.disconnect(),window.removeEventListener(`resize`,A),window.clearTimeout(r)}},[o,A,i,t,u]);let ae=(0,B.useCallback)(async()=>{try{await navigator.clipboard.writeText(X)}catch{let e=document.createElement(`textarea`);e.value=X,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}_(!0)},[]),oe=(0,B.useCallback)(()=>_(!1),[]),z=e=>e.actions.map(t=>e.id===`ai-agent`&&t.label===`Ask AI agent questions`?{...t,onClick:()=>m(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>m(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>m(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>m(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:ae}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>m(`invite-team`)}:t),se=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,V.jsx)(Y,{taskId:e.id,open:!a&&o===e.id,done:!1,wiping:!1,title:e.title,description:e.description,actions:z(e),onToggle:()=>j(e.id),onToggleDone:t=>N(e.id,t)},e.id);if(s&&i)return(0,V.jsx)(Y,{taskId:e.id,ref:n,hidden:!t,open:!1,done:!0,wiping:!1,title:e.title,description:e.description,actions:z(e),onToggle:()=>j(e.id),onToggleDone:t=>N(e.id,t)},e.id);let l=!a&&o===e.id,d=!!c[e.id];return(0,V.jsx)(Y,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:e.description,actions:z(e),onToggle:()=>j(e.id),onToggleDone:t=>N(e.id,t)},e.id)};return re?(0,V.jsx)(b,{}):(0,V.jsxs)(Ce,{"aria-label":`Launchpad`,children:[(0,V.jsx)(ve,{}),(0,V.jsxs)(we,{children:[(0,V.jsx)(y,{style:{margin:0,color:U.eyebrowFg},children:`Launchpad`}),(0,V.jsx)(h,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:U.defaultFg},children:`Get to know Zendesk`})]}),(0,V.jsxs)(Te,{children:[(0,V.jsxs)(Ee,{children:[(0,V.jsx)(E,{style:{margin:0,color:U.defaultFg},children:`Get help from admin copilot`}),(0,V.jsx)(De,{"aria-hidden":`true`})]}),(0,V.jsx)(Oe,{children:wt.map(e=>(0,V.jsx)(je,{children:e},e))})]}),(0,V.jsxs)(`section`,{children:[(0,V.jsxs)(Ie,{children:[(0,V.jsxs)(Le,{children:[(0,V.jsx)(E,{tag:`h2`,style:{margin:0,color:U.defaultFg},children:`Set up your trial essentials`}),(0,V.jsx)(T,{style:{margin:0,color:U.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,V.jsxs)(Re,{children:[(0,V.jsxs)(Ve,{children:[P,` of `,Q,` completed`]}),(0,V.jsx)(ze,{children:(0,V.jsx)(Be,{style:{width:`${P/Q*100}%`}})})]})]}),(0,V.jsxs)(He,{ref:C,$cardBg:o?k(o)&&u!==o?G:W:H.white,children:[D&&u===o&&(0,V.jsx)(We,{$top:D.top,$height:D.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,V.jsx)(Ue,{"data-v2-accordion":!0,children:Z.map(e=>se(e))}),(0,V.jsx)(Ct,{$knowledgeVisual:o===`knowledge`,children:(0,V.jsx)(`img`,{src:Tt[o]||Tt.default,alt:Et[o]??``},o===`ai-agent`?`ai-agent-animation`:o===`knowledge`?`knowledge-bubbles-animation`:o??`default`)})]})]}),p===`articles`&&(0,V.jsx)(ne,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>m(null),onResolved:()=>m(null)}),p===`add`&&(0,V.jsx)(te,{onClose:()=>m(null)}),p===`ask-agent`&&(0,V.jsx)(w,{onClose:()=>m(null)}),p===`connect-email`&&(0,V.jsx)(g,{onClose:()=>m(null)}),p===`invite-team`&&(0,V.jsx)(f,{onClose:()=>m(null)}),I===`nice-work`&&(0,V.jsx)(v,{onKeepGoing:()=>L(`plans`),onClose:()=>L(null)}),I===`plans`&&(0,V.jsx)(M,{onNotNow:()=>ie(!0),onClose:()=>L(null)}),ee&&(0,ue.createPortal)((0,V.jsx)(bt,{onDismiss:oe}),document.body)]})}var Ot={...n,borderRadii:{...n.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function kt(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var At=l`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,jt=o.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`,Mt=o.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Nt=o.div`
  display: flex;
`,Pt=o.main`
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
`;function Ft(){let[e,t]=(0,B.useState)(0),[n,r]=(0,B.useState)(`admin-center`),[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(`welcome`),[c,l]=(0,B.useState)(0),[u,d]=(0,B.useState)(!1),[f,p]=(0,B.useState)(0),[h,g]=(0,B.useState)(null),[_,v]=(0,B.useState)(!0),[y,x]=(0,B.useState)(!1),S=(0,B.useRef)(null),w=(0,B.useRef)(null),T=e=>{r(e),t(0),a(!1)},te=e=>{d(!1),g(null),v(!0),x(!1),s(e),l(e=>e+1)},E=()=>{d(!1),s(`launchpad`),l(e=>e+1)},D=()=>{s(`launchpad`),d(!0)},O=()=>{d(!1)},A=()=>{p(e=>e+1),v(!1),x(!0)};(0,B.useLayoutEffect)(()=>{if(!y)return;x(!1);let e=S.current,t=w.current;if(!e||!t||kt()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),d(!1)},[y]);let M=(0,B.useCallback)(()=>{g(null),v(!0)},[]);return(0,V.jsxs)(I,{theme:Ot,children:[(0,V.jsx)(At,{}),(0,V.jsxs)(jt,{children:[(0,V.jsx)(ee,{currentProduct:n,onProductChange:T}),(0,V.jsxs)(Mt,{children:[(0,V.jsxs)(Nt,{children:[(0,V.jsx)(m,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,V.jsx)(C,{}),n===`ai-agents`&&i&&(0,V.jsx)(j,{})]}),(0,V.jsx)(Pt,{children:(()=>{switch(o){case`welcome`:return(0,V.jsx)(re,{onComplete:D,onSkip:E},c);case`post-trial`:return(0,V.jsx)(b,{},c);default:return(0,V.jsx)(Dt,{dropInKey:f,topSectionReady:_,firstSlotRef:w,welcomeActive:u},c)}})()})]}),(0,V.jsx)(L,{current:o,onSelect:te}),u&&(0,V.jsx)(N,{onClose:O,onComplete:A,cardRef:S,doneCard:$,doneWidth:720}),h&&(0,V.jsx)(k,{source:h.source,target:h.target,onDone:M,children:(0,V.jsx)($,{})})]})]})}(0,le.createRoot)(document.getElementById(`root`)).render((0,V.jsx)(B.StrictMode,{children:(0,V.jsx)(Ft,{})}));