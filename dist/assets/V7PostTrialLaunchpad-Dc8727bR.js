import{D as e,E as t,O as n,S as r,_ as i,b as a,n as o,x as s,y as c}from"./PrototypeToolsGate-D5sd0Nqk.js";import{$ as l,A as u,B as d,D as f,E as p,F as m,G as h,H as g,I as _,J as v,K as y,L as b,M as x,N as S,O as C,P as w,Q as T,R as E,T as D,U as O,V as k,W as ee,X as te,Z as A,a as j,at as M,c as ne,it as re,j as ie,k as ae,l as N,m as P,o as oe,ot as F,p as se,q as ce,r as le,s as ue,st as I,u as de,w as fe,z as pe}from"./LaunchpadMainContent-Glb-C7CB.js";import{a as me,i as he,n as ge,o as _e,r as ve,s as ye,t as be}from"./v2-launchpad-illustration-CXJ_3eyd.js";import{t as xe}from"./v5-idle-visual-D0IxTKWz.js";import{n as Se,t as Ce}from"./v6-ai-glow-open-BvWGDslq.js";import{t as we}from"./zendesk-stroke-8RVA6yuS.js";var L=n(e(),1),Te=n(t(),1),R=o(),z=i,B={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Ee=c`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,De=c`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Oe=c`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,ke=c`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Ae=c`
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,je=r.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: ${({$closing:e,$instant:t,$slowEnter:n})=>e?s`
          ${De} 0.24s ease-in both
        `:t?`none`:n?s`
              ${Ee} 0.7s ease-out both
            `:s`
              ${Ee} 0.24s ease-out both
            `};

  @media (max-width: 768px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Me=r.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${z.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e,$slowEnter:t})=>e?s`
          ${ke} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:t?s`
            ${Ae} 0.85s cubic-bezier(0.22, 1, 0.36, 1) both
          `:s`
            ${Oe} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
          `};

  /* On small screens tall modals (stacked customize panel, card grid, chat)
     can exceed the viewport — let the whole dialog scroll vertically rather
     than clip. Inner scroll areas still work; this is the safety net. Matches
     the 1024px point where WelcomeBody stacks its two columns. */
  @media (max-width: 1024px) {
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  @media (max-width: 768px) {
    width: calc(100vw - 32px);
    max-width: calc(100vw - 32px);
    /* Height follows content, capped so it clears the bottom gap. */
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }

  ${({$fill:e})=>e&&s`
      height: calc(100vh - 48px);
      overflow: hidden;

      @media (max-width: 1024px) {
        overflow: hidden;
      }

      @media (max-width: 768px) {
        height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
        overflow: hidden;
      }
    `}
`,V=r.button`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${z.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,Ne=240;function H({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1,slowEnter:o=!1,fill:s=!1}){let[c,l]=(0,L.useState)(!1),u=e=>{let r=e===`complete`;l(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Ne),!0))};return(0,L.useEffect)(()=>{let e=e=>{e.key===`Escape`&&u()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Te.createPortal)((0,R.jsx)(je,{$closing:c,$instant:a,$slowEnter:o,onMouseDown:u,children:(0,R.jsx)(Me,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:c,$slowEnter:o,$fill:s,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(u):r})}),document.body)}var U=r.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${B.titleFg};
`,W=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,Pe=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${B.headerBg};
  border-bottom: 1px solid ${B.cardBorder};
`,Fe=r.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||B.azureBg};
  color: ${z.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,Ie=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,G=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||B.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||B.emphasisFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }

  @media (max-width: 640px) {
    height: 36px;
    padding: 8px 12px;
  }
`,Le=r.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${B.primaryFg};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    text-decoration: underline;
  }

  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: 640px) {
    font-size: 13px;

    svg {
      display: none;
    }
  }
`,K=r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: ${({$singleRow:e})=>e?`nowrap`:`wrap`};
  gap: ${({$singleRow:e})=>e?`8px`:`12px`};
  padding: 20px;
  background: ${z.white};
  border-top: 1px solid ${B.subtleBorder};
  flex-shrink: 0;

  @media (max-width: 640px) {
    ${({$singleRow:e})=>e&&s`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,Re=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${B.emphasisFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }

  @media (max-width: 640px) {
    height: 36px;
    padding: 8px 12px;
  }
`,ze=r.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,Be=r.span`
  @media (max-width: 640px) {
    display: none;
  }
`,Ve=r.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,He=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
`,Ue=r(He)`
  border: none;
  background: transparent;
  color: ${B.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,We=r(He)`
  border: none;
  background: ${B.emphasisFg};
  color: ${z.white};

  &:hover {
    opacity: 0.9;
  }
`;r.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${B.purpleBg};
  overflow-y: auto;
`,r.div`
  display: flex;
  flex-direction: column;
  background: ${z.white};
  border: 1px solid ${B.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var Ge=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.grey[900]};
`,Ke=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,qe=r.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${B.cardBorder};
  border-radius: 4px;
  background: ${z.white};
`,Je=r.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,Ye=r(pe)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${B.successGreen};
`,Xe=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${z.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,Ze=r.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${B.primaryFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  svg {
    width: 20px;
    height: 20px;
  }
`,Qe=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function $e(){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Ge,{children:`Start URLs`}),Qe.map((e,t)=>(0,R.jsxs)(Ke,{children:[(0,R.jsxs)(qe,{children:[(0,R.jsx)(Je,{children:e}),(0,R.jsx)(Ye,{"aria-label":`Valid`})]}),(0,R.jsx)(Xe,{type:`button`,"aria-label":`Remove URL`,children:(0,R.jsx)(k,{})})]},t)),(0,R.jsxs)(Ze,{type:`button`,children:[(0,R.jsx)(d,{}),`Add URL`]})]})}var et=r.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,tt=r.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex-shrink: 0;
  width: 450px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 900px) {
    width: 100%;
  }

  @media (max-width: 520px) {
    padding: 24px;
  }
`,nt=r.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${B.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,rt=r.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${B.accentEmphasis};
  color: ${z.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,it=r.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,at=r.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: ${({$wide:e})=>e?`none`:`370px`};
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${B.primaryFg}`:`1px solid ${B.subtleBorder}`};
  border-radius: ${({$selected:e,$accordion:t})=>e&&t?`8px 8px 0 0`:`8px`};
  border-bottom-width: ${({$selected:e,$accordion:t})=>e&&t?`0`:void 0};
  background: ${z.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,ot=r.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 8px;
  color: ${B.bodyFg};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  transition: transform 0.16s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,st=r.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,ct=r.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,lt=r.div`
  display: flex;
  flex-direction: column;
`,ut=r.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${B.primaryFg};
  border-top: 1px solid ${B.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${z.white};
  overflow: hidden;
`,dt=r.div`
  box-sizing: border-box;
  max-height: ${({$height:e})=>e?`none`:`220px`};
  height: ${({$height:e})=>e?`${e}px`:`auto`};
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,ft=r.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,pt=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,mt=r.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,ht=r.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,gt=r.span`
  font-size: 12px;
  line-height: 16px;
  color: ${B.statusFg};
`,_t=r.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${z.white};
  border: 1px solid ${B.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,vt=r.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,yt=r.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?B.titleFg:B.bodyFg};
`;r.div`
  height: 20px;
`;var bt=r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${B.headerBg};
  border-top: 1px solid ${B.subtleBorder};
`,xt=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,St=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
`,Ct=r(St)`
  border: 1px solid ${B.dangerFg};
  background: transparent;
  color: ${B.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,wt=r(St)`
  border: none;
  background: transparent;
  color: ${B.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Tt=r(St)`
  border: none;
  background: ${B.successBg};
  color: ${z.white};

  &:hover {
    opacity: 0.9;
  }
`,Et=r.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${B.inputFocusBorder};
  border-radius: 8px;
  background: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Dt=r.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${B.inputFocusBorder};
  border-radius: 8px;
  background: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Ot=c`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,kt=c`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,At=r.div`
  position: absolute;
  left: 50%;
  bottom: 76px;
  z-index: 5;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 260px;
  max-width: calc(100% - 48px);
  padding: 16px 40px 16px 12px;
  border: 1px solid ${B.cardBorder};
  border-radius: 16px;
  background: ${z.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?s`
          ${kt} 0.22s ease-in both
        `:s`
          ${Ot} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,jt=r.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?B.successBg:z.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Mt=r.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?B.successBg:B.emphasisFg};
`,Nt=r.button`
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
  color: ${z.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,Pt=3200,Ft=220;function It({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,L.useState)(!1),a=e===`published`;return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),Pt);return()=>window.clearTimeout(e)},[]),(0,L.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,Ft);return()=>window.clearTimeout(e)},[r,t]),(0,R.jsxs)(At,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,R.jsx)(jt,{$published:a,children:a?(0,R.jsx)(E,{}):(0,R.jsx)(b,{})}),(0,R.jsx)(Mt,{$published:a,children:a?`Article published`:n}),(0,R.jsx)(Nt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,R.jsx)(k,{})})]})}var Lt=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,Rt=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,zt=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Bt=r.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?s`
          ${zt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:s`
          ${Rt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vt=r.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${B.bodyFg};
  text-align: center;
`,Ht=[{id:`a1`,title:`When can I visit in person?`,body:Lt,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

Hey Ricochet ships within the US and offers a few delivery speeds so you can pick what works best for your order.

Available options
• Standard: 3–5 business days
• Expedited: 2 business days
• Overnight: next business day when ordered before 12:00 pm CT

Tracking
• A tracking link is emailed as soon as your order ships.
• Reach out through the contact options if tracking hasn't updated after 48 hours.`,published:!1},{id:`a3`,title:`How do I track my order?`,body:`Tracking your order

Once your order ships, you'll get a confirmation email with a tracking link.

Steps
• Open the confirmation email and select "Track order".
• Enter your order number if prompted.
• Tracking updates can take up to 24 hours to appear.

Need help?
• If your tracking hasn't moved in a few days, contact support and we'll look into it.`,published:!1},{id:`a4`,title:`What is your return policy?`,body:`Returns and refunds

We want you to love your order. If something isn't right, most items can be returned within 30 days of delivery.

What's eligible
• Unused items in original packaging
• Proof of purchase or order number

How to start a return
• Contact support with your order number to receive a prepaid label.
• Refunds are issued to the original payment method within 5–7 business days.`,published:!1},{id:`a5`,title:`Do you offer wholesale pricing?`,body:`Wholesale and bulk orders

Yes — Hey Ricochet offers wholesale pricing for larger and recurring orders.

Getting started
• Reach out through the wholesale option with your business details.
• A team member will follow up with pricing tiers and minimums.

Good to know
• Wholesale orders may have separate lead times.
• Dedicated support is available for ongoing accounts.`,published:!1},{id:`a6`,title:`How do I contact support?`,body:`Contacting support

There are a few ways to get in touch with the Hey Ricochet team.

Options
• Live chat during office hours
• Email for non-urgent questions
• Schedule a Friday appointment for in-person help

Response times
• Chat: typically within a few minutes
• Email: within one business day`,published:!0}],Ut={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function Wt(e,t,n=Ht){let r=n.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...Ut,published:!0}:{...Ut},...r]:r}function Gt(e,t){return t===`knowledge`?`a1`:e?Ut.id:`a1`}function Kt(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function qt(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function Jt({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`,articles:i}){let a=(0,L.useRef)(Wt(n,r,i||Ht)),[o,s]=(0,L.useState)(a.current),[c,u]=(0,L.useState)(Gt(n,r)),[d,f]=(0,L.useState)(`next`),[p,m]=(0,L.useState)(null),[h,_]=(0,L.useState)(!1),[y,b]=(0,L.useState)(null),[x,S]=(0,L.useState)(0),C=(0,L.useRef)(null),w=(0,L.useRef)(null),E=(0,L.useRef)(null),D=(0,L.useCallback)(()=>m(null),[]),O=(0,L.useRef)(!1),ee=(0,L.useRef)(null),te=(0,L.useRef)(null);(0,L.useEffect)(()=>{if(O.current||!(o.length===0||o.every(e=>e.published)))return;O.current=!0,ee.current={published:o.filter(e=>e.published).length,deleted:a.current.length-o.length};let e=window.setTimeout(()=>te.current?.(`complete`),900);return()=>window.clearTimeout(e)},[o]);let j=o.findIndex(e=>e.id===c),M=o[j]||o[0],ne=e=>{let t=o.findIndex(t=>t.id===e);t!==-1&&e!==c&&(f(t>j?`next`:`prev`),_(!1),u(e))},re=e=>s(t=>t.map(t=>t.id===c?{...t,...e}:t)),ie=()=>{s(e=>e.map(e=>e.id===c?{...e,published:!0}:e)),m(`published`);let e=[...o.slice(j+1),...o.slice(0,j)].find(e=>e.id!==c&&!e.published);if(e){let t=o.findIndex(t=>t.id===e.id);f(t>j?`next`:`prev`),_(!1),u(e.id)}},ae=()=>{if(M?.type===`crawler`)return;m(`deleted`),_(!1);let e=o[j+1]||o[j-1]||null;f(o[j+1]?`next`:`prev`),s(e=>e.filter(e=>e.id!==c)),e&&u(e.id)},N=r===`knowledge`;(0,L.useEffect)(()=>{if(!N)return;let e=C.current;if(!e)return;let t=e.clientHeight,n=new ResizeObserver(()=>{let n=e.clientHeight;Math.abs(n-t)<1||(t=n,S(e=>e+1))});return n.observe(e),()=>n.disconnect()},[N]),(0,L.useLayoutEffect)(()=>{if(!N)return;let e=C.current;if(!e)return;let t=[...e.querySelectorAll(`[data-accordion-item]`)],n=t.findIndex(e=>e.dataset.articleId===c),r=t[n],i=r?.querySelector(`[data-article-body]`);if(!r||!i||n<0)return;let a=n>0?t[n-1]:null,o=n<t.length-1?t[n+1]:null,s=e.querySelector(`[data-accordion-list]`),l=s&&parseFloat(getComputedStyle(s).rowGap)||0,u=e.closest(`[role="dialog"]`)?.querySelector(`[aria-label="Close"]`),d=e.getBoundingClientRect().top,f=u?Math.max(16,Math.round(u.getBoundingClientRect().bottom-d+8)):16,p=r.getBoundingClientRect().height-i.getBoundingClientRect().height,m=a?a.getBoundingClientRect().height:0,h=o?o.getBoundingClientRect().height:0,g;if(a){let t=l+(o?l:0);g=e.clientHeight-f-16-m-h-t-p}else{let t=r.getBoundingClientRect().top-d+e.scrollTop,n=o?l:0;g=e.clientHeight-16-t-h-n-p}let _=Math.max(120,Math.round(g));i.style.height=`${_}px`,i.style.maxHeight=`none`,b(e=>e===_?e:_);let v=w.current!==null&&w.current!==c;v&&(E.current=null),w.current=c;let y=0;if(a){let t=a.getBoundingClientRect().top-e.getBoundingClientRect().top;y=Math.max(0,Math.round(e.scrollTop+t-f))}if(Math.abs(e.scrollTop-y)<2||!v&&E.current===y)return;E.current=y;let x=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:y,behavior:v&&!x?`smooth`:`auto`})},[N,c,x]);let P=N?g:A,oe=N?o.filter(e=>e.type!==`crawler`):o,F=(e,{accordion:t=!1}={})=>(0,R.jsxs)(at,{type:`button`,$selected:e.id===c,$compactGap:N,$wide:t,$accordion:t,"aria-expanded":t?e.id===c:void 0,onClick:()=>ne(e.id),children:[(0,R.jsx)(Fe,{$bg:e.type===`crawler`?B.azureBg:B.greyIconBg,children:e.type===`crawler`?(0,R.jsx)(T,{}):(0,R.jsx)(P,{})}),(0,R.jsxs)(ft,{children:[(0,R.jsx)(pt,{children:e.title}),(0,R.jsxs)(mt,{children:[(0,R.jsx)(ht,{$published:qt(e,r)}),(0,R.jsx)(gt,{children:Kt(e,r)})]})]}),t&&(0,R.jsx)(ot,{$open:e.id===c,"aria-hidden":`true`,children:(0,R.jsx)(l,{})})]},e.id);return(0,R.jsx)(H,{width:N?640:1024,fill:N,onClose:e,onComplete:()=>t?.(ee.current),labelledBy:`review-articles-title`,children:e=>(te.current=e,(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),N?(0,R.jsxs)(st,{ref:C,children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,R.jsx)(U,{id:`review-articles-title`,children:`Review knowledge`}),(0,R.jsx)(W,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,R.jsx)(ct,{"data-accordion-list":!0,children:oe.map(e=>{let t=e.id===c;return(0,R.jsxs)(lt,{"data-accordion-item":!0,"data-article-id":e.id,children:[F(e,{accordion:!0}),t&&(0,R.jsxs)(ut,{children:[(0,R.jsx)(dt,{"data-article-body":!0,$height:y,children:e.type===`crawler`?(0,R.jsx)($e,{}):(0,R.jsx)(yt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,R.jsxs)(bt,{children:[(0,R.jsx)(Ct,{type:`button`,onClick:ae,children:`Archive`}),(0,R.jsx)(xt,{children:(0,R.jsx)(Tt,{type:`button`,onClick:ie,children:`Publish`})})]}),p&&(0,R.jsx)(It,{variant:p,removedLabel:`Article archived`,onDismiss:D},`${p}-${c}`)]})]},e.id)})})]}):(0,R.jsxs)(et,{children:[(0,R.jsxs)(tt,{children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,R.jsx)(U,{id:`review-articles-title`,children:N?`Review knowledge`:`Review articles`}),(0,R.jsx)(W,{children:N?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,R.jsx)(it,{children:o.map(e=>F(e))})]}),(0,R.jsxs)(nt,{children:[(0,R.jsx)(rt,{children:M?.type===`crawler`?`Crawler content`:`Article content`}),(0,R.jsxs)(_t,{children:[M?(0,R.jsx)(Bt,{$direction:d,children:M.type===`crawler`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Pe,{children:[(0,R.jsx)(Fe,{$bg:B.azureBg,$size:40,$icon:16,children:(0,R.jsx)(T,{})}),(0,R.jsx)(Ie,{children:M.title})]}),(0,R.jsx)(vt,{children:(0,R.jsx)($e,{})}),(0,R.jsx)(bt,{children:(0,R.jsx)(xt,{style:{marginLeft:`auto`},children:(0,R.jsx)(Tt,{type:`button`,onClick:ie,children:`Done`})})})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Pe,{children:[(0,R.jsx)(Fe,{$bg:B.azureBg,$size:40,$icon:16,children:(0,R.jsx)(P,{})}),!N&&h?(0,R.jsx)(Et,{"aria-label":`Article title`,value:M.title,onChange:e=>re({title:e.target.value})}):(0,R.jsx)(Ie,{children:M.title})]}),(0,R.jsx)(vt,{children:!N&&h?(0,R.jsx)(Dt,{"aria-label":`Article body`,value:M.body,onChange:e=>re({body:e.target.value})}):(0,R.jsx)(yt,{style:{whiteSpace:`pre-wrap`},children:M.body})}),(0,R.jsxs)(bt,{children:[(0,R.jsx)(Ct,{type:`button`,onClick:ae,children:N?`Archive`:`Delete`}),(0,R.jsxs)(xt,{children:[!N&&(0,R.jsx)(wt,{type:`button`,onClick:()=>_(e=>!e),children:h?`Done`:`Edit`}),(0,R.jsx)(Tt,{type:`button`,onClick:ie,children:`Publish`})]})]})]})},c):(0,R.jsx)(Vt,{children:`All articles reviewed.`}),p&&(0,R.jsx)(It,{variant:p,removedLabel:N?`Article archived`:`Article deleted`,onDismiss:D},`${p}-${c}`)]})]})]}),(0,R.jsx)(K,{$singleRow:N,children:N?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Re,{type:`button`,onClick:e,children:`Close`}),(0,R.jsxs)(ze,{children:[(0,R.jsxs)(Le,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,R.jsx)(Be,{children:`Edit in Knowledge admin`}),(0,R.jsx)(Ve,{children:`Edit`}),(0,R.jsx)(v,{})]}),(0,R.jsxs)(G,{type:`button`,onClick:e,children:[(0,R.jsx)(Be,{children:`Test your AI agent again`}),(0,R.jsx)(Ve,{children:`Test AI agent`})]})]})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Le,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,R.jsx)(v,{})]}),(0,R.jsx)(G,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var Yt=r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${B.blueBg};
  border-bottom: 1px solid ${B.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,Xt=r.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${B.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,Zt=c`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Qt=c`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,$t=40,en=320,tn=90,nn=r.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${Zt} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${$t}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,rn=r.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${B.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${z.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,an=r.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,on=r.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${B.agentLabelFg};
`,sn=r.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${z.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.agentBubbleFg};
`,cn=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,ln=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${B.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${B.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${Qt} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>en+e*tn}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (max-width: 520px) {
    height: auto;
    min-height: 32px;
    white-space: normal;
    text-align: right;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,un=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,dn=r.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 2px solid ${B.inputFocusBorder};
  border-radius: 30px;
  background: ${z.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.inputPlaceholderFg};
`,fn=r.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${B.emphasisFg};
  color: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
  }
`,pn=[`Do you accept used returns?`,`How do I start an exchange?`],mn=`Hi Maya — thanks for reaching out. I checked order #1842 and your two bags of house blend are packed at our Buda roastery. They ship today, and you’ll get a tracking email as soon as the carrier scans the box. If you’d rather pick them up, we can hold the order for Thursday office hours or a Friday appointment. Just say which you prefer and I’ll set it up.

Thanks,
Joe the Coffee Guy`,hn=r.span`
  display: inline-flex;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: #f3d5c4;

  svg {
    width: 40px;
    height: 40px;
  }
`,gn=r(un)`
  align-items: flex-end;
`,_n=r.textarea`
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
  height: auto;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px solid ${B.inputFocusBorder};
  border-radius: 20px;
  background: ${z.white};
  color: ${B.agentBubbleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  resize: none;

  &:focus {
    outline: none;
  }
`;function vn(){return(0,R.jsxs)(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[(0,R.jsx)(`circle`,{cx:`20`,cy:`20`,r:`20`,fill:`#f3d5c4`}),(0,R.jsx)(`circle`,{cx:`20`,cy:`16`,r:`7`,fill:`#e2b394`}),(0,R.jsx)(`path`,{d:`M8 36c2.2-7 7-10 12-10s9.8 3 12 10`,fill:`#c98462`}),(0,R.jsx)(`path`,{d:`M13 15c1.2-3 3.4-4.5 7-4.5 2.2 0 4 .6 5.4 1.8`,fill:`#3d2a22`}),(0,R.jsx)(`circle`,{cx:`17.2`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`}),(0,R.jsx)(`circle`,{cx:`22.6`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`})]})}function yn({onClose:e,ticket:t}){let[n,r]=(0,L.useState)(t?.draft||mn),i=(0,L.useRef)(null);return(0,L.useLayoutEffect)(()=>{let e=i.current;e&&(e.style.height=`auto`,e.style.height=`${e.scrollHeight}px`)},[n]),(0,R.jsx)(H,{width:544,onClose:e,labelledBy:`example-ticket-title`,fill:!0,children:e=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),(0,R.jsxs)(Yt,{children:[(0,R.jsx)(U,{id:`example-ticket-title`,children:`We created an example customized ticket`}),(0,R.jsx)(W,{children:`Respond like an agent with our copilot assist.`})]}),(0,R.jsxs)(Xt,{children:[(0,R.jsxs)(nn,{children:[(0,R.jsx)(hn,{children:(0,R.jsx)(vn,{})}),(0,R.jsxs)(an,{children:[(0,R.jsx)(on,{children:t?.customer||`Customer Ticket`}),(0,R.jsx)(sn,{children:t?.message||(0,R.jsx)(R.Fragment,{children:`Hi, I ordered two bags of the house blend yesterday for our office (order #1842) and tracking still says it hasn't shipped. We're in Buda — could I pick it up instead?`})})]})]}),(0,R.jsxs)(gn,{children:[(0,R.jsx)(_n,{ref:i,"aria-label":`Copilot suggested reply`,spellCheck:!1,value:n,onChange:e=>r(e.target.value)}),(0,R.jsx)(fn,{type:`button`,children:`Send`})]})]}),(0,R.jsx)(K,{style:{justifyContent:`flex-end`},children:(0,R.jsx)(G,{type:`button`,onClick:e,children:`Done`})})]})})}function bn({onClose:e,profile:t}){let n=t?.suggestedQuestions?.length?t.suggestedQuestions:pn;return(0,R.jsx)(H,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),(0,R.jsxs)(Yt,{children:[(0,R.jsx)(U,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,R.jsx)(W,{children:`The more knowledge, the more it can answer.`})]}),(0,R.jsxs)(Xt,{children:[(0,R.jsxs)(nn,{children:[(0,R.jsx)(rn,{"aria-hidden":`true`}),(0,R.jsxs)(an,{children:[(0,R.jsx)(on,{children:t?.agentName||`AI agent`}),(0,R.jsx)(sn,{children:t?.agentGreeting||`Hi there. Got a question? I’m here to help.`})]})]}),(0,R.jsx)(cn,{children:n.map((e,t)=>(0,R.jsx)(ln,{type:`button`,$index:t,children:e},e))}),(0,R.jsxs)(un,{children:[(0,R.jsx)(dn,{children:`Ask AI agent a question`}),(0,R.jsx)(fn,{type:`button`,children:`Send`})]})]}),(0,R.jsxs)(K,{children:[(0,R.jsxs)(Le,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,R.jsx)(v,{})]}),(0,R.jsx)(G,{type:`button`,onClick:e,children:`Done`})]})]})})}var xn=r.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Sn=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Cn=r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,wn=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,Tn=r.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${z.grey[100]};
  border-radius: 4px;
`,En=r.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Dn=r.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;

  img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }
`,On=r.div`
  padding-left: 28px;
`;function kn({onClose:e}){let[t,n]=(0,L.useState)(`gmail`),[r,i]=(0,L.useState)(!0);return(0,R.jsx)(H,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),(0,R.jsxs)(xn,{children:[(0,R.jsxs)(Sn,{children:[(0,R.jsx)(U,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,R.jsx)(W,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,R.jsxs)(Cn,{children:[(0,R.jsx)(wn,{children:`Choose your support email provider`}),(0,R.jsxs)(Tn,{children:[(0,R.jsxs)(En,{children:[(0,R.jsx)(h,{children:(0,R.jsx)(O,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,R.jsx)(y,{children:`Gmail`})})}),t===`gmail`&&(0,R.jsx)(On,{children:(0,R.jsx)(h,{children:(0,R.jsx)(ee,{checked:r,onChange:e=>i(e.target.checked),children:(0,R.jsx)(y,{children:`Create tickets from last 50 emails`})})})})]}),(0,R.jsx)(Dn,{children:(0,R.jsx)(`img`,{src:f,alt:``})})]}),(0,R.jsxs)(Tn,{children:[(0,R.jsx)(En,{children:(0,R.jsx)(h,{children:(0,R.jsx)(O,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,R.jsx)(y,{children:`Microsoft Exchange`})})})}),(0,R.jsx)(Dn,{children:(0,R.jsx)(`img`,{src:p,alt:``})})]}),(0,R.jsx)(Tn,{children:(0,R.jsx)(En,{children:(0,R.jsx)(h,{children:(0,R.jsxs)(O,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,R.jsx)(y,{children:`Another email`}),(0,R.jsx)(ce,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,R.jsxs)(K,{children:[(0,R.jsx)(Ue,{type:`button`,onClick:e,children:`Close`}),(0,R.jsx)(We,{type:`button`,onClick:e,children:`Next`})]})]})})}var An=r.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,jn=r.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Mn=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Nn=r.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Pn=r.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Fn=r.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,In=r.button`
  grid-column: 1;
  justify-self: start;
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  color: #1f73b7;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,Ln=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`;function Rn({onClose:e}){return(0,R.jsx)(H,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),(0,R.jsxs)(An,{children:[(0,R.jsxs)(Sn,{children:[(0,R.jsx)(U,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,R.jsx)(W,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,R.jsxs)(jn,{children:[(0,R.jsxs)(Mn,{children:[(0,R.jsx)(Ln,{children:`Send an email invite`}),(0,R.jsx)(Pn,{type:`email`,"aria-label":`Send an email invite`})]}),(0,R.jsxs)(Mn,{children:[(0,R.jsxs)(Nn,{children:[(0,R.jsx)(Ln,{children:`Give them a role`}),(0,R.jsx)(b,{"aria-hidden":`true`,width:16,height:16})]}),(0,R.jsxs)(Fn,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,R.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,R.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,R.jsx)(In,{type:`button`,children:`+ Add`})]})]}),(0,R.jsxs)(K,{children:[(0,R.jsx)(Ue,{type:`button`,onClick:e,children:`Close`}),(0,R.jsx)(We,{type:`button`,onClick:e,children:`Invite`})]})]})})}var zn={primary:`#191919`,desc:`#797979`},Bn=r.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,Vn=r.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,Hn=r.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${B.titleFg};
`,Un=r.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,Wn=r.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${B.cardBorder};
  border-radius: 8px;
  background: ${z.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: #b7bcc0;
    box-shadow: 0 2px 6px rgba(10, 13, 14, 0.1);
    background: #fcfcfc;
  }

  /* The 220px min-width would overflow a phone-width dialog; let cards go
     full-width single-column below the two-up tablet range. */
  @media (max-width: 520px) {
    flex-basis: 100%;
    min-width: 0;
    max-width: none;
  }
`,Gn=r.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 40px;

  img {
    width: 40px;
    height: 40px;
    object-fit: contain;
  }

  svg {
    width: 34px;
    height: 34px;
    color: ${B.titleFg};
  }
`,Kn=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,qn=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${zn.primary};
`,Jn=r.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${zn.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,Yn=r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${z.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,Xn=r.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,Zn=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
`,Qn=r(Zn)`
  border: none;
  background: transparent;
  color: ${B.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,$n=r(Zn)`
  border: none;
  background: ${B.emphasisFg};
  color: ${z.white};

  &:hover {
    opacity: 0.9;
  }
`,er=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:x},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:ie},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:u},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:ae},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:C}];function tr({onClose:e}){return(0,R.jsx)(H,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),(0,R.jsxs)(Bn,{children:[(0,R.jsxs)(Vn,{children:[(0,R.jsx)(Hn,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,R.jsx)(W,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,R.jsx)(Un,{children:er.map(e=>(0,R.jsxs)(Wn,{type:`button`,children:[(0,R.jsx)(Gn,{children:e.icon===`file`?(0,R.jsx)(A,{"aria-hidden":`true`}):(0,R.jsx)(`img`,{src:e.img,alt:``})}),(0,R.jsxs)(Kn,{children:[(0,R.jsx)(qn,{children:e.title}),(0,R.jsx)(Jn,{children:e.desc})]})]},e.id))})]}),(0,R.jsxs)(Yn,{children:[(0,R.jsx)(Qn,{type:`button`,onClick:e,children:`Cancel`}),(0,R.jsxs)(Xn,{children:[(0,R.jsxs)(Le,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,R.jsx)(v,{})]}),(0,R.jsx)($n,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var nr=544,rr=433,ir=433,ar=866,q=`cubic-bezier(0.16, 1, 0.3, 1)`,or=1e3,sr=620,cr=c`
  0% {
    opacity: 1;
    transform: translate3d(0, -12px, 0) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx), 420px, 0) rotate(var(--rot));
  }
`,lr=r.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  border-radius: inherit;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`,ur=r.span`
  position: absolute;
  top: -8px;
  left: ${({$left:e})=>e}%;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>Math.round(e*.55)}px;
  border-radius: ${({$round:e})=>e?`50%`:`2px`};
  background: ${({$color:e})=>e};
  --dx: ${({$dx:e})=>e}px;
  --rot: ${({$rot:e})=>e}deg;
  animation: ${cr} ${({$duration:e})=>e}ms cubic-bezier(0.22, 0.61, 0.36, 1)
    ${({$delay:e})=>e}ms both;
`,dr=[`#037f52`,`#1f73b7`,`#8d59b1`,`#d93f4c`,`#f5c518`,`#2f3130`];function fr(){let e=(0,L.useMemo)(()=>Array.from({length:36},(e,t)=>({id:t,left:(t*17+7)%100,size:6+t%5,color:dr[t%dr.length],delay:t%8*40,duration:1400+t%6*180,dx:(t%9-4)*18,rot:(t%2==0?1:-1)*(180+t%5*40),round:t%3==0})),[]);return(0,R.jsx)(lr,{"aria-hidden":`true`,children:e.map(e=>(0,R.jsx)(ur,{$left:e.left,$size:e.size,$color:e.color,$delay:e.delay,$duration:e.duration,$dx:e.dx,$rot:e.rot,$round:e.round},e.id))})}var pr=c`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,mr=r.div`
  width: 100%;
  animation: ${pr} 0.32s ${q} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hr=r.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,gr=r.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?rr:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${z.white};
  border-right: 1px solid ${B.subtleBorder};
  transition: width 0.44s ${q}, opacity 0.32s ${q},
    transform 0.44s ${q};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${B.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,_r=r.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${rr}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,vr=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,yr=r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,br=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,xr=r.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Sr=r.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${B.subtleBorder};
  background: ${z.white};
`,Cr=r.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,wr=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,Tr=r.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${z.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,Er=r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Dr=r.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${B.subtleBorder};
  border-radius: 12px;
  background: ${z.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,Or=r.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,kr=r.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Ar=r.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,jr=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.titleFg};
`,Mr=r.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${B.titleFg};
`,Nr=r.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${B.emphasisFg};
  color: ${z.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Pr=r.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${B.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${B.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Fr=r(Yt)`
  gap: 4px;
`,Ir=c`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Lr=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Rr=r(nn)`
  animation: ${Ir} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${$t}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,zr=r.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${Lr} 0.4s ${q} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Br=r.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?ir:nr}px;
  transition: width 0.44s ${q};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Vr=r.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${B.blueBg};
  min-height: 560px;
`,Hr=r.div`
  padding: 40px 24px 0;
`,Ur=r.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${z.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,Wr=r.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px 72px;
  min-height: 0;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,Gr=r(Xt)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${q};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Kr=r(W)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${q}, transform 0.32s ${q};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,qr=r.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${q};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Jr=r.div`
  overflow: hidden;
  min-height: 0;
`,Yr=r.div`
  flex: 1 1 auto;
  min-height: 12px;
`,Xr=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,Zr=r(ln)`
  animation-delay: ${({$index:e})=>e*tn}ms;
`,Qr=520,$r=600,ei=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:m},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:w},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:S}];function ti({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i,profile:a}){let[o,s]=(0,L.useState)(!1),[c,l]=(0,L.useState)(`professional`),[u,d]=(0,L.useState)(!1),[f,p]=(0,L.useState)(!1),[m,h]=(0,L.useState)(!0),[g,v]=(0,L.useState)(!1),y=(0,L.useRef)(0),b=a?.suggestedQuestions?.length?a.suggestedQuestions:pn,x=a?.agentName||`AI agent`,S=a?.agentGreeting||`Hi there. Got a question? I’m here to help.`,C=`We gave it starting info from ${a?.host||`your website`}. Ask it a question!`;return(0,L.useEffect)(()=>()=>window.clearTimeout(y.current),[]),(0,L.useEffect)(()=>{if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){h(!1);return}let e=window.setTimeout(()=>h(!1),2600);return()=>window.clearTimeout(e)},[]),(0,L.useEffect)(()=>{if(g)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){d(!0),p(!0);return}d(!1),p(!1);let e=[window.setTimeout(()=>d(!0),Qr),window.setTimeout(()=>p(!0),$r)];return()=>e.forEach(e=>window.clearTimeout(e))},[g]),(0,R.jsx)(H,{width:g?i??or:o?ar:nr,onClose:e,labelledBy:o?`welcome-agent-customize-title`:`welcome-agent-title`,instantOverlay:!0,slowEnter:!0,children:e=>{let i=()=>{v(e=>e||(y.current=window.setTimeout(()=>t?.(),sr),!0))};return g?(0,R.jsx)(mr,{ref:n,children:r?(0,R.jsx)(r,{}):(0,R.jsx)(j,{})}):(0,R.jsxs)(R.Fragment,{children:[m?(0,R.jsx)(fr,{}):null,(0,R.jsx)(V,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,R.jsx)(k,{})}),(0,R.jsxs)(hr,{children:[(0,R.jsxs)(gr,{$open:o,"aria-hidden":!o,children:[(0,R.jsxs)(_r,{children:[(0,R.jsxs)(vr,{children:[(0,R.jsx)(U,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,R.jsxs)(W,{children:[C,` You can edit anytime.`]})]}),(0,R.jsxs)(yr,{children:[(0,R.jsx)(br,{children:`Customize tone and voice`}),(0,R.jsxs)(xr,{children:[(0,R.jsxs)(Cr,{children:[(0,R.jsx)(wr,{children:`AI agent name`}),(0,R.jsx)(Tr,{children:x})]}),(0,R.jsxs)(Cr,{$gap:12,children:[(0,R.jsx)(wr,{children:`Conversation style`}),(0,R.jsx)(Er,{children:ei.map(e=>(0,R.jsxs)(Dr,{children:[(0,R.jsx)(Or,{"aria-hidden":`true`,children:(0,R.jsx)(kr,{src:e.img,alt:``})}),(0,R.jsxs)(Ar,{children:[(0,R.jsx)(jr,{children:e.title}),e.sub&&(0,R.jsx)(Mr,{children:e.sub})]}),c===e.id?(0,R.jsxs)(Nr,{children:[(0,R.jsx)(_,{"aria-hidden":`true`}),`Selected`]}):(0,R.jsx)(Pr,{type:`button`,onClick:()=>l(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,R.jsx)(Sr,{children:(0,R.jsx)(G,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,R.jsx)(Br,{$expanded:o,children:o?(0,R.jsxs)(Vr,{children:[(0,R.jsx)(Hr,{children:(0,R.jsx)(Ur,{children:`Ask your AI agent questions`})}),(0,R.jsxs)(Wr,{children:[(0,R.jsxs)(Rr,{children:[(0,R.jsx)(rn,{"aria-hidden":`true`}),(0,R.jsxs)(an,{children:[(0,R.jsx)(on,{children:x}),(0,R.jsx)(sn,{children:S})]})]}),(0,R.jsx)(Yr,{"aria-hidden":`true`}),(0,R.jsx)(qr,{$open:f,children:(0,R.jsx)(Jr,{children:(0,R.jsxs)(zr,{children:[(0,R.jsx)(Xr,{children:b.map((e,t)=>(0,R.jsx)(Zr,{type:`button`,$index:t,children:e},e))}),(0,R.jsxs)(un,{children:[(0,R.jsx)(dn,{children:`Ask AI agent a question`}),(0,R.jsx)(fn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Fr,{children:[(0,R.jsx)(U,{id:`welcome-agent-title`,children:`Your agent is ready`}),(0,R.jsx)(Kr,{$visible:u,"aria-hidden":!u,children:C})]}),(0,R.jsxs)(Gr,{$compact:!f,children:[(0,R.jsxs)(Rr,{children:[(0,R.jsx)(rn,{"aria-hidden":`true`}),(0,R.jsxs)(an,{children:[(0,R.jsx)(on,{children:x}),(0,R.jsx)(sn,{children:S})]})]}),(0,R.jsx)(Yr,{"aria-hidden":`true`}),(0,R.jsx)(qr,{$open:f,children:(0,R.jsx)(Jr,{children:(0,R.jsxs)(zr,{children:[(0,R.jsx)(Xr,{children:b.map((e,t)=>(0,R.jsx)(Zr,{type:`button`,$index:t,children:e},e))}),(0,R.jsxs)(un,{children:[(0,R.jsx)(dn,{children:`Ask AI agent a question`}),(0,R.jsx)(fn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!o&&(0,R.jsxs)(K,{children:[(0,R.jsx)(Le,{href:`#`,onClick:e=>{e.preventDefault(),s(!0)},children:`Customize tone and voice`}),(0,R.jsx)(G,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var ni=r.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;r.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex-shrink: 0;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;

  @media (max-width: 900px) {
    width: 100%;
    padding: 40px 32px;
  }
`;var ri=r.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,ii=r.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;r.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,r.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,r.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,r.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${B.successBg};
  color: ${z.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.emphasisFg};
`;var ai=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${B.emphasisFg};
  color: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #1f2120;
  }
`,oi=r.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
  width: 370px;
  max-width: 100%;
  padding: 48px 40px;

  p {
    max-width: 100%;
    white-space: normal;
    overflow-wrap: break-word;
    text-wrap: balance;
  }

  @media (max-width: 900px) {
    width: auto;
    align-items: center;
    text-align: center;
    padding: 32px 24px;
  }

  @media (max-width: 480px) {
    padding: 24px 20px;
  }
`,si=r.span`
  display: inline-flex;
  color: #03363d;

  svg {
    width: 45px;
    height: 45px;
  }
`,ci=r.span`
  display: block;
  margin-top: 8px;
  font-size: 32px;
  line-height: 1;
`,li=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;

  @media (max-width: 900px) {
    align-items: center;
  }
`,ui=r(K)`
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 768px) {
    flex-wrap: nowrap;
    justify-content: center;
    gap: 8px;
    padding: 16px;

    button {
      height: 40px;
      padding: 8px 12px;
      white-space: nowrap;
    }
  }
`,di=r.img`
  position: absolute;
  top: 20px;
  left: 10px;
  width: 596px;
  height: auto;
  display: block;

  @media (max-width: 900px) {
    position: relative;
    top: auto;
    left: auto;
    width: 100%;
    max-width: 480px;
  }
`;function fi({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,R.jsx)(H,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(ni,{children:[(0,R.jsxs)(oi,{children:[(0,R.jsx)(li,{children:(0,R.jsx)(si,{"aria-hidden":`true`,children:(0,R.jsx)(we,{})})}),(0,R.jsxs)(U,{id:`v4-completion-title`,children:[`You've seen only some of what Zendesk can do`,` `,(0,R.jsx)(ci,{role:`img`,"aria-label":`Celebrate`,children:`🎉`})]}),(0,R.jsx)(W,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,R.jsxs)(ri,{"aria-hidden":`true`,children:[(0,R.jsx)(ii,{}),(0,R.jsx)(di,{src:D,alt:``})]})]}),(0,R.jsxs)(ui,{children:[(0,R.jsx)(G,{type:`button`,onClick:e,children:`See plan options`}),(0,R.jsx)(ai,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var pi=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,mi=r.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${B.emphasisFg};
`,hi=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.emphasisFg};
`,gi=r.div`
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: 16px;
  padding: 10px 32px 24px;

  @media (max-width: 760px) {
    flex-direction: column;
    align-items: stretch;
    padding: 10px 24px 24px;
  }
`,_i=r.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?z.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,vi=r.div`
  position: absolute;
  top: -12px;
  left: 34px;
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  background: #e4eaf6;
  color: #1f335a;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  white-space: nowrap;
`,yi=r.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${B.emphasisFg};
`,bi=r.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,xi=r.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${B.emphasisFg};
`,Si=r.div`
  font-size: 12px;
  line-height: 16px;
  color: ${B.emphasisFg};
`,Ci=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${B.emphasisFg};
  color: ${z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #1f2120;
  }
`,wi=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.emphasisFg};
`,Ti=r.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Ei=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${B.emphasisFg};
`,Di=r.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Oi=r.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${B.emphasisFg};
`,ki=r.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${B.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${B.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,Ai=r.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,ji=r.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${B.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Mi=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Ni({onNotNow:e,onClose:t,brand:n=`Joe’s Coffee`}){return(0,R.jsx)(H,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(pi,{children:[(0,R.jsxs)(mi,{id:`reco-title`,children:[`Compare plans for `,n]}),(0,R.jsx)(hi,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,R.jsx)(gi,{children:Mi.map(e=>(0,R.jsxs)(_i,{$recommended:e.recommended,children:[e.tag&&(0,R.jsx)(vi,{children:e.tag}),(0,R.jsx)(yi,{children:e.name}),(0,R.jsxs)(bi,{children:[(0,R.jsx)(xi,{children:e.price}),(0,R.jsxs)(Si,{children:[`per agent / month`,(0,R.jsx)(`br`,{}),`billed annually`]})]}),(0,R.jsx)(Ci,{type:`button`,children:`Select plan`}),(0,R.jsx)(wi,{children:e.desc}),(0,R.jsx)(Ti,{}),(0,R.jsx)(Ei,{children:e.featuresTitle}),(0,R.jsx)(Di,{children:e.features.map(e=>(0,R.jsxs)(Oi,{children:[e.ai&&(0,R.jsxs)(ki,{children:[(0,R.jsx)(fe,{}),`AI`]}),(0,R.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,R.jsxs)(Ai,{children:[(0,R.jsx)(Le,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,R.jsx)(ji,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var J=i,Y={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Pi=J.white,Fi=J.white;J.white,J.white;var X=`cubic-bezier(0.16, 1, 0.3, 1)`,Ii=`cubic-bezier(0.33, 0, 0.2, 1)`,Z=360,Li=720,Ri=1e3,zi=216,Bi=392,Vi=`100%`,Hi=a`
  [data-v7-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v7-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v7-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v7-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v7-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v7-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v7-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v7-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v7-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v7-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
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
`;var Ui=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Wi=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Gi=560,Ki=c`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,qi=c`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-6px) scale(0.99);
  }
`,Ji=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Yi=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Xi=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Zi=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Qi=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,$i=r.article`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${J.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px 8px;
  }
`,ea=r.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,ta=r.section`
  margin-bottom: 24px;
`,na=r.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ra=r(te)`
  width: 18px;
  height: 18px;
  color: ${Y.accent};
  flex-shrink: 0;
`,ia=r.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 480px) {
    flex-wrap: nowrap;
    gap: 6px;
  }
`,aa=r.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${Y.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  white-space: nowrap;
  transition: background-color 0.15s ease;

  @media (max-width: 480px) {
    padding: 0 12px;
  }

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
`;function oa(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function sa({children:e}){let t=oa();return(0,R.jsx)(aa,{type:`button`,onMouseMove:t,children:e})}var ca=r.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${Y.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function la({children:e,icon:t,...n}){let r=oa();return(0,R.jsxs)(aa,{type:`button`,onMouseMove:r,...n,children:[t&&(0,R.jsx)(ca,{children:(0,R.jsx)(t,{"aria-hidden":`true`})}),e]})}var ua=r.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${J.white};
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
`;function da({children:e,icon:t,...n}){return(0,R.jsxs)(ua,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,R.jsx)(t,{"aria-hidden":`true`}),e]})}var fa=r.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
`,pa=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1 1 auto;
`,ma=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex: 0 0 220px;
  width: 220px;
  max-width: 100%;

  @media (max-width: 768px) {
    flex-basis: auto;
    width: 100%;
    align-items: stretch;
  }
`,ha=r.div`
  width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,ga=r.div`
  height: 100%;
  background: ${Y.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,_a=r(I)`
  && {
    margin: 0;
    color: ${Y.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,va=r.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${J.white};
  border: 1px solid ${Y.cardBorder};
  border-radius: 16px;
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,ya=r.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: min-content;
  display: flex;
  flex-direction: column;
  background: ${J.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
  }
`,ba=r.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,xa=r.div`
  position: absolute;
  left: 0;
  width: ${Vi};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Fi:Pi};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${Z}ms ${X},
    height ${Z}ms ${X};

  ${({$wiping:e})=>e&&s`
      animation: ${Ui} ${Li}ms ${Ii} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Sa=r.li`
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
    ${({$open:e})=>e?Y.inputBorder:Y.cardBorder};
  isolation: isolate;
  background: ${({$open:e,$done:t})=>e?t?Y.green100:Y.blue100:`transparent`};

  /* Closed rows stay opaque white so the glow cannot show through. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({$open:e})=>e?`transparent`:J.white};
    z-index: 0;
    pointer-events: none;
  }

  & > *:not([data-row-glow]) {
    position: relative;
    z-index: 2;
  }

  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    gap: ${({$open:e})=>e?`16px`:`0`};
    padding: 8px;
    padding-bottom: ${({$open:e})=>e?`20px`:`8px`};
    min-height: auto;
  }
`,Ca=r.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${zi}px;
  height: ${zi}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,wa=r.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${zi}px;
  height: ${zi}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Ta=r.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${Y.linkFg};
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
`,Ea=r.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${Wi} ${Z}ms ${X} both;

  @media (max-width: 480px) {
    padding-left: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Da=r.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${Z}ms ${X};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Oa=r.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 480px) {
    gap: 16px;
  }
`,ka=r.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${Wi} ${Z}ms ${X} both;

  @media (max-width: 480px) {
    justify-content: center;
    gap: 4px;
    padding-left: 0;

    & > button {
      padding-left: 12px;
      padding-right: 12px;
    }

    & > button[data-variant='basic'] {
      padding-left: 8px;
      padding-right: 8px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Aa=r.span`
  display: inline-flex;
  transition: transform ${Z}ms ${X};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ja=r.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&s`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Ma=r.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Na=r.button`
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
    color: ${({$done:e})=>e?Y.successFg:J.grey[600]};
  }

  ${({$done:e})=>e&&s`
      animation: ${Qi} 0.32s ${X} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Pa=r.button`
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
  color: ${J.grey[600]};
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
`,Fa=r.button`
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
`,Ia=r(Fa)`
  height: 40px;
  padding: 10px 16px;
  background: ${Y.emphasis};
  color: ${J.white};
`,La=r(Fa)`
  background: transparent;
  color: ${Y.emphasis};
`,Ra=r.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${J.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${Y.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,za=r.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Ba=r.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Y.emphasis};
  white-space: nowrap;
`,Va=r.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Y.eyebrowFg};
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,Ha=r.span`
  display: none;

  @media (max-width: 480px) {
    display: block;
    flex: 1 0 100%;
    margin: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    letter-spacing: -0.0004px;
    text-align: center;
    color: ${Y.eyebrowFg};
  }
`,Ua=r.span`
  display: block;
  max-width: 148px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  letter-spacing: -0.0004px;
  text-align: center;
  color: ${Y.eyebrowFg};

  & > span {
    white-space: nowrap;
  }
`;function Wa(e){let t=e.match(/^(.*\.)([^.]+\.[^.]+)$/);return t?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{children:t[1]}),(0,R.jsx)(`wbr`,{}),(0,R.jsx)(`span`,{children:t[2]})]}):e}var Ga=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ka=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,qa=r.div`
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
  background: ${J.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?s`
          ${Ka} 0.22s ease-in both
        `:s`
          ${Ga} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ja=r.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${Y.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Ya=r.div`
  flex: 1 1 0;
  min-width: 0;
`,Xa=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Y.successFg};
`,Za=r.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${Y.emphasis};
`,Qa=r.button`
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
  color: ${J.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,$a=3200,eo=220;function to({onDismiss:e}){let[t,n]=(0,L.useState)(!1);return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),$a);return()=>window.clearTimeout(e)},[]),(0,L.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,eo);return()=>window.clearTimeout(n)},[t,e]),(0,R.jsxs)(qa,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,R.jsx)(Ja,{"aria-hidden":`true`,children:(0,R.jsx)(E,{})}),(0,R.jsxs)(Ya,{children:[(0,R.jsx)(Xa,{children:`Copied email to clipboard`}),(0,R.jsx)(Za,{children:`Send an email to see how your support is shaping up`})]}),(0,R.jsx)(Qa,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,R.jsx)(k,{})})]})}var no={primary:Ia,basic:La};function ro(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,R.jsx)(da,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,R.jsx)(la,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,R.jsxs)(Ra,{type:`button`,onClick:e.onClick,...t,children:[(0,R.jsx)(ge,{"aria-hidden":`true`}),(0,R.jsxs)(za,{children:[(0,R.jsx)(Ba,{children:e.label}),(0,R.jsx)(Va,{children:e.sublabel})]})]},e.label);let n=no[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,R.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,R.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,R.jsx)(i,{"aria-hidden":`true`})]},e.label)}function io(e){return(0,R.jsx)(so,{children:e.map(e=>(0,R.jsxs)(co,{children:[(0,R.jsx)(lo,{children:e.heading}),ro({...e,sublabel:void 0}),e.sublabel&&(0,R.jsx)(Ua,{children:Wa(e.sublabel)})]},e.heading))})}function ao(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,R.jsxs)(so,{children:[t&&(0,R.jsxs)(co,{children:[(0,R.jsx)(lo,{children:`For admins like you`}),ro(t)]}),n&&(0,R.jsxs)(co,{children:[(0,R.jsx)(lo,{children:`For your team`}),ro(n)]})]})}var oo=(0,L.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:u,onToggleDone:d},f){let p=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),u())},m=(0,R.jsxs)(Ma,{"data-accordion-chrome":!0,$open:t,children:[t?(0,R.jsx)(M,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,R.jsx)(F,{tag:`h3`,style:{margin:0,color:Y.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,R.jsx)(I,{style:{margin:0,color:Y.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,R.jsxs)(Sa,{ref:f,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,R.jsx)(wa,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,R.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,R.jsxs)(ja,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:u,onKeyDown:t?void 0:p,"aria-expanded":t?void 0:!1,children:[(0,R.jsx)(Na,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?d(e):u():d(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,R.jsx)(pe,{"aria-hidden":`true`}):(0,R.jsx)(ve,{"aria-hidden":`true`})}),m,(0,R.jsx)(Pa,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),u()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,R.jsx)(Aa,{$open:t,"aria-hidden":`true`,children:(0,R.jsx)(l,{})})})]}),(0,R.jsx)(Da,{$open:t,children:(0,R.jsxs)(Oa,{children:[t&&s.length>0&&(0,R.jsxs)(ka,{children:[c===`copilot-columns`?ao(s):c===`headed-columns`?io(s):s.map(e=>ro(e)),c!==`headed-columns`&&s.filter(e=>e.variant===`share-email`&&e.sublabel).map(e=>(0,R.jsx)(Ha,{children:e.sublabel},e.sublabel))]}),t&&(0,R.jsx)(Ea,{children:(0,R.jsx)(Ta,{type:`button`,onClick:d,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),so=r.div`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 32px;
  align-items: start;
  width: 100%;

  @media (max-width: 480px) {
    justify-content: space-evenly;
    gap: 8px;
  }
`,co=r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  min-width: 0;

  @media (max-width: 480px) {
    align-items: center;

    button {
      padding-left: 10px;
      padding-right: 10px;
    }
  }
`,lo=r.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Y.emphasis};
`,uo=r.aside`
  position: relative;
  flex: 0 0 ${Bi}px;
  width: ${Bi}px;
  min-width: ${Bi}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border-left: 1px solid ${Y.visualBorder};
  overflow: hidden;

  @media (max-width: 1024px) {
    ${({$fixedSide:e})=>e?``:`
    flex: none;
    width: 100%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid ${Y.visualBorder};
    min-height: 280px;
    `}
  }

  @media (max-width: 640px) {
    display: ${({$fixedSide:e})=>e?`block`:`none`};
  }
`,fo=r.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Gi}ms ${X}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,po=r.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,mo=r.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e,$duration:t})=>e?s`${e} ${t??Z}ms ${t?`cubic-bezier(0.33, 0, 0.2, 1)`:X} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function ho(e,t){return e&&t?Y.green100:Y.blue200}var go=[`What can copilot do?`,`Help me get started`],_o={"ai-agent":ne,knowledge:de,copilot:P,default:be},vo={"ai-agent":ue,knowledge:N,copilot:se},yo=`support@joescoffee.zendesk.com`;function bo(e,{agentReady:t=!1,viewLabel:n=null}={}){return n?[{label:n,icon:ye,variant:`primary`}]:e?[{label:`Ask AI agent customer questions`,icon:ye,variant:`primary`}]:t?[{label:`Check out your agent`,icon:ye,variant:`primary`}]:[{label:`Create an AI agent`,icon:ye,variant:`primary`}]}function xo(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function So(e,t=!1){return e.id===`ai-agent`?xo(t):e.description}var Co=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:ye,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:_e,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Connect your email, or start with one we made for you.`,layout:`headed-columns`,actions:[{heading:`Already have one`,label:`Connect email`,icon:me,variant:`primary`},{heading:`Need one now`,label:`Copy address`,sublabel:yo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:he,variant:`primary`}]}];function wo(e){if(!e?.length)return Co;let t=[...Co];return e.forEach(({after:e,task:n})=>{let r=t.findIndex(t=>t.id===e);t.splice(r===-1?t.length:r+1,0,n)}),t}function To(e){return e?Co.findIndex(t=>t.id===e):-1}function Eo(e){return e===`knowledge`}function Do(e){return e===`copilot`}var Q=`idle`;function Oo(e,t){return e&&t?t:Q}function ko(e){return e===Q?xe:_o[e]||_o.default}function Ao(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function jo({aiGlowOpen:e,openRowDone:t}){return e?(0,R.jsx)(Ca,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,R.jsx)(`img`,{src:t?Se:Ce,alt:``})}):null}function Mo({taskId:e,active:t,done:n,forceDirection:r,fixedSide:i=!1,revealMs:a}){let o=Oo(t,e),s=(0,L.useRef)(o),c=(0,L.useRef)(!0),l=a??Z,u=typeof a==`number`,[d,f]=(0,L.useState)(!1),[p,m]=(0,L.useState)({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:u});(0,L.useEffect)(()=>{f(!0)},[]),(0,L.useLayoutEffect)(()=>{if(c.current){c.current=!1,s.current=o;return}let e=s.current;if(e===o)return;let t=To(e===Q?null:e),n=To(o===Q?null:o),i=1;r===1||r===-1?i=r:t<0&&n>=0?i=1:n<0&&t>=0?i=-1:n>t?i=1:n<t&&(i=-1),m({outgoingVisualKey:e||null,incomingVisualKey:o,direction:i,animateEnter:e===Q});let a=window.setTimeout(()=>{m({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:!1}),s.current=o},l);return()=>window.clearTimeout(a)},[o,r,l]);let h=ho(t,n),g=p.incomingVisualKey??o,_=g===Q,v=Eo(g),y=Do(g),b=u?Ki:p.direction>0?Ji:Yi,x=u?qi:p.direction>0?Xi:Zi;return(0,R.jsxs)(uo,{$fixedSide:i,"aria-label":`Task preview`,children:[(0,R.jsx)(fo,{$color:h,$animate:d}),(0,R.jsxs)(po,{children:[p.outgoingVisualKey&&(0,R.jsx)(mo,{$layered:!0,$idleVisual:p.outgoingVisualKey===Q,$copilotVisual:Do(p.outgoingVisualKey),$knowledgeVisual:Eo(p.outgoingVisualKey),$animation:x,$duration:u?l:void 0,src:ko(p.outgoingVisualKey),alt:``}),g&&(0,R.jsx)(mo,{$layered:!!p.outgoingVisualKey,$idleVisual:_,$copilotVisual:y,$knowledgeVisual:v,$animation:p.outgoingVisualKey||p.animateEnter?b:void 0,$duration:u?l:void 0,src:ko(g),alt:_?``:vo[g]??``})]})]})}function No(){let e=Co[0];return(0,R.jsx)(ba,{children:(0,R.jsx)(oo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:So(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function Po({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,initialModal:i=null,hideCopilot:a=!1,afterHeader:o=null,essentialsSectionTitle:s=`Set up your trial essentials`,essentialsHeading:c,onAllDone:l=null,profile:u=null,initialDone:d=null,agentViewLabel:f=null,onViewAgent:p=null,extraTasks:m=null}){let h=(0,L.useMemo)(()=>wo(m),[m]),g=h.length,_=u?.launchpad,v=_?.supportEmail||yo,y=e>(0,L.useRef)(e).current,b=r&&!y&&!d,[x,S]=(0,L.useState)(()=>d?h.find(e=>!d.includes(e.id))?.id??null:r?null:h[0].id),[C,w]=(0,L.useState)(()=>d?Object.fromEntries(d.map(e=>[e,!0])):{}),[T,E]=(0,L.useState)(null),[D,O]=(0,L.useState)(i===`ask-agent`?`ask-agent`:null),[k,ee]=(0,L.useState)(!1),te=(0,L.useRef)(C),A=(0,L.useRef)(0),j=(0,L.useRef)(null),[ne,re]=(0,L.useState)(null),[ie,ae]=(0,L.useState)(null),N=(0,L.useCallback)(e=>e===`ai-agent`?y||!!C[`ai-agent`]:!!C[e],[y,C]),P=(0,L.useCallback)(()=>{let e=j.current,{openRowGradient:t,aiGlowOpen:n}=Ao(e,x);re(t),ae(n)},[x]);(0,L.useEffect)(()=>{te.current=C},[C]),(0,L.useEffect)(()=>()=>window.clearTimeout(A.current),[]),(0,L.useEffect)(()=>{if(!T)return;let e=window.setTimeout(()=>E(null),Li);return()=>window.clearTimeout(e)},[T]),(0,L.useEffect)(()=>{y&&t&&(w(e=>({...e,"ai-agent":!0})),S(`knowledge`))},[y,t]);let oe=x?N(x):!1,se=e=>{S(t=>t===e?null:e)},ce=(e,t)=>{t.stopPropagation(),C[e]?(window.clearTimeout(A.current),E(null),w(t=>({...t,[e]:!1})),S(e)):(E(e),w(t=>({...t,[e]:!0})),window.clearTimeout(A.current),A.current=window.setTimeout(()=>{let t=te.current,n=h.findIndex(t=>t.id===e),r=[...h.slice(n+1),...h.slice(0,n)].find(e=>!t[e.id]);r&&S(r.id)},Ri))},le=h.reduce((e,t)=>t.id===`ai-agent`?e+(y||C[`ai-agent`]?1:0):e+ +!!C[t.id],0),ue=le===g,[I,de]=(0,L.useState)(!1),[fe,pe]=(0,L.useState)(!1),[me,he]=(0,L.useState)(!1),ge=(0,L.useRef)(!1);(0,L.useEffect)(()=>{ue&&!ge.current&&(ge.current=!0,l?l():de(!0))},[ue,l]);let _e=(0,L.useCallback)(()=>{de(!1),pe(!0)},[]),ve=(0,L.useCallback)(()=>{de(!1),he(!0)},[]),ye=(0,L.useCallback)(()=>{pe(!1),de(!0)},[]),be=(0,L.useCallback)(()=>{pe(!1),he(!0)},[]);(0,L.useLayoutEffect)(()=>{P();let e=j.current;if(!e)return;let t=x?e.querySelector(`[data-v7-accordion-item][data-task-id="${x}"]`):null,n=new ResizeObserver(P);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,P),()=>{n.disconnect(),window.removeEventListener(`resize`,P)}},[x,P,y,t,T,C]);let xe=(0,L.useCallback)(async()=>{try{await navigator.clipboard.writeText(v)}catch{let e=document.createElement(`textarea`);e.value=v,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}ee(!0)},[v]),Se=(0,L.useCallback)(()=>ee(!1),[]),Ce=(e,t=!1,{agentReady:n=!1}={})=>(e.id===`ai-agent`?bo(t,{agentReady:n,viewLabel:f}):e.actions).map(t=>e.id===`ai-agent`?{...t,onClick:p||(()=>O(`ask-agent`))}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>O(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>O(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>O(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>O(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,sublabel:v,onClick:xe}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>O(`invite-team`)}:t),we=e=>{let r=e.id===`ai-agent`;if(r&&b)return(0,R.jsx)(oo,{taskId:e.id,open:x===e.id,done:!1,wiping:!1,title:e.title,description:So(e,!1),actions:Ce(e,!1,{agentReady:!0}),actionsLayout:e.layout,onToggle:()=>se(e.id),onToggleDone:t=>ce(e.id,t)},e.id);if(r&&y)return(0,R.jsx)(oo,{taskId:e.id,ref:n,hidden:!t,open:x===e.id,done:!0,wiping:!1,title:e.title,description:So(e,!0),actions:Ce(e,!0),actionsLayout:e.layout,onToggle:()=>se(e.id),onToggleDone:t=>ce(e.id,t)},e.id);let i=!b&&x===e.id,a=e.id===`ai-agent`?N(`ai-agent`):!!C[e.id];return(0,R.jsx)(oo,{taskId:e.id,open:i,done:a,wiping:T===e.id,title:e.title,description:So(e,a),actions:Ce(e,a),actionsLayout:e.layout,onToggle:()=>se(e.id),onToggleDone:t=>ce(e.id,t)},e.id)},z=b&&x===`ai-agent`,B=z?`ai-agent`:x,Ee=z||!b&&!!x,De=z?!1:B?N(B):!1;return me?(0,R.jsx)(ps,{}):(0,R.jsxs)($i,{"aria-labelledby":`launchpad-heading`,children:[(0,R.jsx)(Hi,{}),(0,R.jsx)(Ro,{}),o,!a&&(0,R.jsx)(zo,{}),(0,R.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,R.jsxs)(fa,{children:[(0,R.jsxs)(pa,{children:[(0,R.jsx)(M,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:Y.defaultFg},children:c??s}),(0,R.jsx)(F,{style:{margin:0,color:Y.descFg},children:`Follow the path from your first AI answer to your whole team resolving faster.`})]}),(0,R.jsxs)(ma,{children:[(0,R.jsxs)(_a,{children:[le,` of `,g,` completed`]}),(0,R.jsx)(ha,{role:`meter`,"aria-label":`Trial essentials completed`,"aria-valuemin":0,"aria-valuemax":g,"aria-valuenow":le,children:(0,R.jsx)(ga,{style:{width:`${le/g*100}%`}})})]})]}),(0,R.jsxs)(va,{children:[(0,R.jsxs)(ya,{ref:j,children:[(0,R.jsx)(jo,{aiGlowOpen:ie,openRowDone:oe}),ne&&T===x&&(0,R.jsx)(xa,{$top:ne.top,$height:ne.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,R.jsx)(ba,{"data-v7-accordion":!0,children:h.map(e=>we(e))})]}),(0,R.jsx)(Mo,{taskId:B,active:Ee,done:De})]})]}),D===`articles`&&(0,R.jsx)(Jt,{variant:`knowledge`,includeCrawlerFirst:!0,articles:_?.articles,onClose:()=>O(null),onResolved:()=>O(null)}),D===`add`&&(0,R.jsx)(tr,{onClose:()=>O(null)}),D===`ask-agent`&&(0,R.jsx)(bn,{profile:u,onClose:()=>O(null)}),D===`example-ticket`&&(0,R.jsx)(yn,{ticket:_?.ticket,onClose:()=>O(null)}),D===`connect-email`&&(0,R.jsx)(kn,{onClose:()=>O(null)}),D===`invite-team`&&(0,R.jsx)(Rn,{onClose:()=>O(null)}),I&&!fe&&(0,R.jsx)(fi,{onSeePlans:_e,onKeepExploring:ve,onClose:()=>de(!1)}),fe&&(0,R.jsx)(Ni,{brand:u?.brand,onNotNow:be,onClose:ye}),k&&(0,Te.createPortal)((0,R.jsx)(to,{onDismiss:Se}),document.body)]})}var Fo=()=>Object.fromEntries(Co.map(e=>[e.id,!0]));function Io(){let[e,t]=(0,L.useState)(null),[n,r]=(0,L.useState)(Fo),[i,a]=(0,L.useState)(null),[o,s]=(0,L.useState)(null),[c,l]=(0,L.useState)(!1),u=(0,L.useRef)(null),[d,f]=(0,L.useState)(null),[p,m]=(0,L.useState)(null),h=(0,L.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=Ao(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,L.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Li);return()=>window.clearTimeout(e)},[i]),(0,L.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{i.stopPropagation(),n[e]?(a(null),r(t=>({...t,[e]:!1})),t(e)):(a(e),r(t=>({...t,[e]:!0})))},y=(0,L.useCallback)(async()=>{try{await navigator.clipboard.writeText(yo)}catch{let e=document.createElement(`textarea`);e.value=yo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,L.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?bo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Check out your agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>s(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Hi,{}),(0,R.jsxs)(va,{children:[(0,R.jsxs)(ya,{ref:u,children:[(0,R.jsx)(jo,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,R.jsx)(xa,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,R.jsx)(ba,{"data-v7-accordion":!0,children:Co.map(t=>{let r=!!n[t.id];return(0,R.jsx)(oo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:So(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,R.jsx)(Mo,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,R.jsx)(Jt,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,R.jsx)(tr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,R.jsx)(bn,{onClose:()=>s(null)}),o===`example-ticket`&&(0,R.jsx)(yn,{onClose:()=>s(null)}),o===`connect-email`&&(0,R.jsx)(kn,{onClose:()=>s(null)}),o===`invite-team`&&(0,R.jsx)(Rn,{onClose:()=>s(null)}),c&&(0,Te.createPortal)((0,R.jsx)(to,{onDismiss:b}),document.body)]})}var Lo=$i;function Ro(){return(0,R.jsxs)(ea,{children:[(0,R.jsx)(I,{style:{margin:0,color:Y.eyebrowFg},children:`Launchpad`}),(0,R.jsx)(re,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:Y.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function zo(){return(0,R.jsxs)(ta,{children:[(0,R.jsxs)(na,{children:[(0,R.jsx)(M,{tag:`h2`,style:{margin:0,color:Y.defaultFg},children:`Get help from admin copilot`}),(0,R.jsx)(ra,{"aria-hidden":`true`})]}),(0,R.jsx)(ia,{children:go.map(e=>(0,R.jsx)(`li`,{children:(0,R.jsx)(sa,{children:e})},e))})]})}var Bo=i,$={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},Vo=1800,Ho=110,Uo=`cubic-bezier(0.16, 1, 0.3, 1)`,Wo=392,Go=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ko=r.section`
  animation: ${Go} 0.55s ${Uo} both;
  animation-delay: ${({$index:e=0})=>e*Ho}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,qo=r.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,Jo=r.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Yo=r.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${$.cardBorder};
  border-radius: 16px;
  background: ${Bo.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,Xo=r.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Zo=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Qo=r.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,$o=r.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,es=r.div`
  display: flex;
  border-bottom: 1px solid ${$.cardBorder};
`,ts=r.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$active:e})=>e?$.linkFg:$.emphasis};
  cursor: pointer;
  border-bottom: 3px solid ${({$active:e})=>e?$.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${$.defaultFg};
  }
`,ns=r.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${Bo.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,rs=r.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${$.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${Bo.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${$.cardBorder};
    border-bottom: none;
  }
`,is=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${$.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,as=r.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,os=r(I)`
  && {
    margin: 0;
    color: ${$.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,ss=r.button`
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
  color: ${Bo.grey[600]};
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
`,cs=r.div`
  flex: 0 0 ${Wo}px;
  width: ${Wo}px;
  min-width: ${Wo}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${$.green100};
  border: 1px solid ${$.visualBorder};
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
    border-left: 1px solid ${$.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,ls=[`{More stuff}`,`Trial essentials`];ls[0];var us=ls[1],ds=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function fs(){let[e,t]=(0,L.useState)(ls[0]);return(0,R.jsxs)(Lo,{"aria-label":`Launchpad`,children:[(0,R.jsx)(Ko,{$index:0,children:(0,R.jsx)(Ro,{})}),(0,R.jsxs)(qo,{children:[(0,R.jsx)(Ko,{$index:1,children:(0,R.jsx)(zo,{})}),(0,R.jsx)(Ko,{$index:2,children:(0,R.jsxs)(Jo,{children:[(0,R.jsx)(M,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Team performance`}),(0,R.jsxs)(Yo,{children:[(0,R.jsx)(Xo,{children:(0,R.jsx)(oe,{"aria-hidden":`true`})}),(0,R.jsxs)(Zo,{children:[(0,R.jsx)(F,{isBold:!0,style:{margin:0,color:$.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,R.jsx)(F,{style:{margin:0,color:$.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,R.jsx)(Ko,{$index:3,children:(0,R.jsxs)(Jo,{children:[(0,R.jsx)(Qo,{children:(0,R.jsxs)($o,{children:[(0,R.jsx)(M,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Keep exploring`}),(0,R.jsx)(I,{style:{margin:0,color:$.descFg},children:`Get the most out of your x-day trial`})]})}),(0,R.jsx)(es,{role:`tablist`,children:ls.map(n=>(0,R.jsx)(ts,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===us?(0,R.jsx)(Io,{}):(0,R.jsxs)(ns,{children:[(0,R.jsx)(rs,{children:ds.map(e=>(0,R.jsxs)(is,{children:[(0,R.jsxs)(as,{children:[(0,R.jsx)(F,{style:{margin:0,color:$.defaultFg},children:e.title}),(0,R.jsx)(os,{children:e.subtitle})]}),(0,R.jsx)(ss,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,R.jsx)(l,{"aria-hidden":`true`})})]},e.id))}),(0,R.jsx)(cs,{"aria-hidden":`true`,children:(0,R.jsx)(`img`,{src:be,alt:``})})]})]})})]})]})}function ps(){let[e,t]=(0,L.useState)(!1);return(0,L.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),Vo);return()=>window.clearTimeout(e)},[]),e?(0,R.jsx)(fs,{}):(0,R.jsx)(le,{})}export{ti as i,No as n,Po as r,ps as t};