import{A as e,C as t,D as n,O as r,S as i,a,v as o,w as s,x as c,y as l}from"./StyledButton-DxG7bmeN.js";import{i as u,t as d}from"./PrototypeToolsGate-BUbkcS7y.js";import{t as f}from"./ThemeProvider-xYsijWip.js";import{$ as p,A as m,B as h,C as g,D as _,E as v,F as y,G as b,H as x,I as S,L as C,M as w,N as ee,O as T,P as E,R as D,S as O,T as te,U as k,V as ne,W as A,Z as j,a as re,at as ie,ct as M,et as ae,it as oe,j as se,k as ce,lt as le,nt as ue,o as de,ot as fe,r as pe,rt as me,st as he,t as ge,tt as _e,ut as ve,w as ye,z as N}from"./LaunchpadMainContent-8KxoMv6N.js";import{t as be}from"./check-double-stroke-DerRfW7D.js";import{t as xe}from"./trial-welcome-hero-BCnuSsLZ.js";import{o as Se}from"./prototypeCatalog-DzbCuSpF.js";import{a as Ce,i as we,n as Te,o as Ee,r as De,s as Oe,t as ke}from"./v2-launchpad-illustration-BCBFY068.js";import{t as Ae}from"./v5-idle-visual-DkYGowGR.js";import{n as je,t as Me}from"./v6-ai-glow-open-BvWGDslq.js";import{t as Ne}from"./Progress-3p2_kQSm.js";var Pe=e(n(),1),Fe=u(),P=e(r()),F=a(),Ie=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,F.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,F.jsx)(`title`,{id:t,children:e}):null,(0,F.jsx)(`path`,{fill:`currentColor`,d:`M5.61 3.312a.5.5 0 01.718-.69l.062.066 4 5a.5.5 0 01.054.542l-.054.082-4 5a.5.5 0 01-.83-.55l.05-.074L9.359 8l-3.75-4.688z`})]})),I=l,L={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Le=c`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Re=c`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,ze=c`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Be=c`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Ve=s.div`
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
  animation: ${({$closing:e,$instant:n})=>e?t`
          ${Re} 0.24s ease-in both
        `:n?`none`:t`
            ${Le} 0.24s ease-out both
          `};

  @media (max-width: 768px) {
    padding: 16px 16px calc(96px + env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,He=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${I.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e})=>e?t`
          ${Be} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:t`
          ${ze} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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
    max-width: calc(100vw - 32px);
    max-height: calc(100dvh - 32px - 96px - env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,R=s.button`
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
  color: ${I.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,Ue=240;function z({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1}){let[o,s]=(0,P.useState)(!1),c=e=>{let r=e===`complete`;s(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Ue),!0))};return(0,P.useEffect)(()=>{let e=e=>{e.key===`Escape`&&c()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Pe.createPortal)((0,F.jsx)(Ve,{$closing:o,$instant:a,onMouseDown:c,children:(0,F.jsx)(He,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:o,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(c):r})}),document.body)}var B=s.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.titleFg};
`,V=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,We=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${L.headerBg};
  border-bottom: 1px solid ${L.cardBorder};
`,Ge=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||L.azureBg};
  color: ${I.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,Ke=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,H=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||L.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||L.emphasisFg};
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
`,U=s.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${L.primaryFg};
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
`,W=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: ${({$singleRow:e})=>e?`nowrap`:`wrap`};
  gap: ${({$singleRow:e})=>e?`8px`:`12px`};
  padding: 20px;
  background: ${I.white};
  border-top: 1px solid ${L.subtleBorder};
  flex-shrink: 0;

  @media (max-width: 640px) {
    ${({$singleRow:e})=>e&&t`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,qe=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${L.emphasisFg};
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
`,Je=s.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,Ye=s.span`
  @media (max-width: 640px) {
    display: none;
  }
`,Xe=s.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,Ze=s.button`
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
`,Qe=s(Ze)`
  border: none;
  background: transparent;
  color: ${L.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,$e=s(Ze)`
  border: none;
  background: ${L.emphasisFg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`;s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${L.purpleBg};
  overflow-y: auto;
`,s.div`
  display: flex;
  flex-direction: column;
  background: ${I.white};
  border: 1px solid ${L.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var et=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.grey[900]};
`,tt=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,nt=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${L.cardBorder};
  border-radius: 4px;
  background: ${I.white};
`,rt=s.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,it=s(C)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${L.successGreen};
`,at=s.button`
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
  color: ${I.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,ot=s.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${L.primaryFg};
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
`,st=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function ct(){return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(et,{children:`Start URLs`}),st.map((e,t)=>(0,F.jsxs)(tt,{children:[(0,F.jsxs)(nt,{children:[(0,F.jsx)(rt,{children:e}),(0,F.jsx)(it,{"aria-label":`Valid`})]}),(0,F.jsx)(at,{type:`button`,"aria-label":`Remove URL`,children:(0,F.jsx)(N,{})})]},t)),(0,F.jsxs)(ot,{type:`button`,children:[(0,F.jsx)(D,{}),`Add URL`]})]})}var lt=s.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,ut=s.div`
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
`,dt=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${L.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,ft=s.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${L.accentEmphasis};
  color: ${I.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,pt=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,mt=s.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: ${({$wide:e})=>e?`none`:`370px`};
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${L.primaryFg}`:`1px solid ${L.subtleBorder}`};
  border-radius: ${({$selected:e,$accordion:t})=>e&&t?`8px 8px 0 0`:`8px`};
  border-bottom-width: ${({$selected:e,$accordion:t})=>e&&t?`0`:void 0};
  background: ${I.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,ht=s.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 8px;
  color: ${L.bodyFg};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  transition: transform 0.16s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,gt=s.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,_t=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,vt=s.div`
  display: flex;
  flex-direction: column;
`,yt=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${L.primaryFg};
  border-top: 1px solid ${L.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${I.white};
  overflow: hidden;
`,bt=s.div`
  max-height: 220px;
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,xt=s.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  border: 0;
  border-top: 1px solid ${L.subtleBorder};
  background: ${L.headerBg};
  color: ${L.emphasisFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  text-align: left;

  &:hover {
    background: #f0f0f0;
  }

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${L.bodyFg};
  }
`,St=s.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Ct=s.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${L.bodyFg};
`,wt=s.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Tt=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Et=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Dt=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Ot=s.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,kt=s.span`
  font-size: 12px;
  line-height: 16px;
  color: ${L.statusFg};
`,At=s.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${I.white};
  border: 1px solid ${L.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,jt=s.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,Mt=s.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?L.titleFg:L.bodyFg};
`;s.div`
  height: 20px;
`;var Nt=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${L.headerBg};
  border-top: 1px solid ${L.subtleBorder};
`,Pt=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ft=s.button`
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
`,It=s(Ft)`
  border: 1px solid ${L.dangerFg};
  background: transparent;
  color: ${L.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,Lt=s(Ft)`
  border: none;
  background: transparent;
  color: ${L.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Rt=s(Ft)`
  border: none;
  background: ${L.successBg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`,zt=s.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${L.inputFocusBorder};
  border-radius: 8px;
  background: ${I.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Bt=s.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${L.inputFocusBorder};
  border-radius: 8px;
  background: ${I.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Vt=c`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,Ht=c`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,Ut=s.div`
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
  border: 1px solid ${L.cardBorder};
  border-radius: 16px;
  background: ${I.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?t`
          ${Ht} 0.22s ease-in both
        `:t`
          ${Vt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Wt=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?L.successBg:I.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Gt=s.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?L.successBg:L.emphasisFg};
`,Kt=s.button`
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
  color: ${I.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,qt=3200,Jt=220;function Yt({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,P.useState)(!1),a=e===`published`;return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),qt);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,Jt);return()=>window.clearTimeout(e)},[r,t]),(0,F.jsxs)(Ut,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,F.jsx)(Wt,{$published:a,children:a?(0,F.jsx)(S,{}):(0,F.jsx)(y,{})}),(0,F.jsx)(Gt,{$published:a,children:a?`Article published`:n}),(0,F.jsx)(Kt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,F.jsx)(N,{})})]})}var Xt=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,Zt=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Qt=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,$t=s.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?t`
          ${Qt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:t`
          ${Zt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,en=s.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${L.bodyFg};
  text-align: center;
`,tn=[{id:`a1`,title:`When can I visit in person?`,body:Xt,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],nn={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function rn(e,t){let n=tn.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...nn,published:!0}:{...nn},...n]:n}function an(e,t){return t===`knowledge`?`a1`:e?nn.id:`a1`}function on(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function sn(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function cn({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let i=(0,P.useRef)(rn(n,r)),[a,o]=(0,P.useState)(i.current),[s,c]=(0,P.useState)(an(n,r)),[l,u]=(0,P.useState)(`next`),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(!1),g=(0,P.useCallback)(()=>f(null),[]),_=(0,P.useRef)(!1),v=(0,P.useRef)(null),y=(0,P.useRef)(null);(0,P.useEffect)(()=>{if(_.current||!(a.length===0||a.every(e=>e.published)))return;_.current=!0,v.current={published:a.filter(e=>e.published).length,deleted:i.current.length-a.length};let e=window.setTimeout(()=>y.current?.(`complete`),900);return()=>window.clearTimeout(e)},[a]);let b=a.findIndex(e=>e.id===s),x=a[b]||a[0],S=e=>{let t=a.findIndex(t=>t.id===e);t===-1||e===s||(u(t>b?`next`:`prev`),m(!1),c(e))},C=e=>o(t=>t.map(t=>t.id===s?{...t,...e}:t)),w=()=>{o(e=>e.map(e=>e.id===s?{...e,published:!0}:e)),f(`published`);let e=[...a.slice(b+1),...a.slice(0,b)].find(e=>e.id!==s&&!e.published);if(e){let t=a.findIndex(t=>t.id===e.id);u(t>b?`next`:`prev`),m(!1),c(e.id)}},ee=()=>{if(x?.type===`crawler`)return;f(`deleted`),m(!1);let e=a[b+1]||a[b-1]||null;u(a[b+1]?`next`:`prev`),o(e=>e.filter(e=>e.id!==s)),e&&c(e.id)},T=r===`knowledge`,E=T?h:ae,D=T?a.filter(e=>e.type!==`crawler`):a,O=D[D.findIndex(e=>e.id===s)+1]||null,te=(e,{accordion:t=!1}={})=>(0,F.jsxs)(mt,{type:`button`,$selected:e.id===s,$compactGap:T,$wide:t,$accordion:t,"aria-expanded":t?e.id===s:void 0,onClick:()=>S(e.id),children:[(0,F.jsx)(Ge,{$bg:e.type===`crawler`?L.azureBg:L.greyIconBg,children:e.type===`crawler`?(0,F.jsx)(_e,{}):(0,F.jsx)(E,{})}),(0,F.jsxs)(Tt,{children:[(0,F.jsx)(Et,{children:e.title}),(0,F.jsxs)(Dt,{children:[(0,F.jsx)(Ot,{$published:sn(e,r)}),(0,F.jsx)(kt,{children:on(e,r)})]})]}),t&&(0,F.jsx)(ht,{$open:e.id===s,"aria-hidden":`true`,children:(0,F.jsx)(ue,{})})]},e.id);return(0,F.jsx)(z,{width:T?640:1024,onClose:e,onComplete:()=>t?.(v.current),labelledBy:`review-articles-title`,children:e=>(y.current=e,(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),T?(0,F.jsxs)(gt,{children:[(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,F.jsx)(B,{id:`review-articles-title`,children:`Review knowledge`}),(0,F.jsx)(V,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,F.jsx)(_t,{children:D.map(e=>{let t=e.id===s;return(0,F.jsxs)(vt,{children:[te(e,{accordion:!0}),t&&(0,F.jsxs)(yt,{children:[(0,F.jsx)(bt,{children:e.type===`crawler`?(0,F.jsx)(ct,{}):(0,F.jsx)(Mt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,F.jsxs)(Nt,{children:[(0,F.jsx)(It,{type:`button`,onClick:ee,children:`Archive`}),(0,F.jsx)(Pt,{children:(0,F.jsx)(Rt,{type:`button`,onClick:w,children:`Publish`})})]}),O&&(0,F.jsxs)(xt,{type:`button`,onClick:()=>S(O.id),children:[(0,F.jsxs)(St,{children:[(0,F.jsx)(Ct,{children:`Next article`}),(0,F.jsx)(wt,{children:O.title})]}),(0,F.jsx)(Ie,{})]}),d&&(0,F.jsx)(Yt,{variant:d,removedLabel:`Article archived`,onDismiss:g},`${d}-${s}`)]})]},e.id)})})]}):(0,F.jsxs)(lt,{children:[(0,F.jsxs)(ut,{children:[(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,F.jsx)(B,{id:`review-articles-title`,children:T?`Review knowledge`:`Review articles`}),(0,F.jsx)(V,{children:T?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,F.jsx)(pt,{children:a.map(e=>te(e))})]}),(0,F.jsxs)(dt,{children:[(0,F.jsx)(ft,{children:x?.type===`crawler`?`Crawler content`:`Article content`}),(0,F.jsxs)(At,{children:[x?(0,F.jsx)($t,{$direction:l,children:x.type===`crawler`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(We,{children:[(0,F.jsx)(Ge,{$bg:L.azureBg,$size:40,$icon:16,children:(0,F.jsx)(_e,{})}),(0,F.jsx)(Ke,{children:x.title})]}),(0,F.jsx)(jt,{children:(0,F.jsx)(ct,{})}),(0,F.jsx)(Nt,{children:(0,F.jsx)(Pt,{style:{marginLeft:`auto`},children:(0,F.jsx)(Rt,{type:`button`,onClick:w,children:`Done`})})})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(We,{children:[(0,F.jsx)(Ge,{$bg:L.azureBg,$size:40,$icon:16,children:(0,F.jsx)(E,{})}),!T&&p?(0,F.jsx)(zt,{"aria-label":`Article title`,value:x.title,onChange:e=>C({title:e.target.value})}):(0,F.jsx)(Ke,{children:x.title})]}),(0,F.jsx)(jt,{children:!T&&p?(0,F.jsx)(Bt,{"aria-label":`Article body`,value:x.body,onChange:e=>C({body:e.target.value})}):(0,F.jsx)(Mt,{style:{whiteSpace:`pre-wrap`},children:x.body})}),(0,F.jsxs)(Nt,{children:[(0,F.jsx)(It,{type:`button`,onClick:ee,children:T?`Archive`:`Delete`}),(0,F.jsxs)(Pt,{children:[!T&&(0,F.jsx)(Lt,{type:`button`,onClick:()=>m(e=>!e),children:p?`Done`:`Edit`}),(0,F.jsx)(Rt,{type:`button`,onClick:w,children:`Publish`})]})]})]})},s):(0,F.jsx)(en,{children:`All articles reviewed.`}),d&&(0,F.jsx)(Yt,{variant:d,removedLabel:T?`Article archived`:`Article deleted`,onDismiss:g},`${d}-${s}`)]})]})]}),(0,F.jsx)(W,{$singleRow:T,children:T?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(qe,{type:`button`,onClick:e,children:`Close`}),(0,F.jsxs)(Je,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,F.jsx)(Ye,{children:`Edit in Knowledge admin`}),(0,F.jsx)(Xe,{children:`Edit`}),(0,F.jsx)(j,{})]}),(0,F.jsxs)(H,{type:`button`,onClick:e,children:[(0,F.jsx)(Ye,{children:`Test your AI agent again`}),(0,F.jsx)(Xe,{children:`Test AI agent`})]})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,F.jsx)(j,{})]}),(0,F.jsx)(H,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var ln=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${L.blueBg};
  border-bottom: 1px solid ${L.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,un=s.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${L.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,dn=c`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,fn=c`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,pn=40,mn=320,hn=90,gn=s.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${dn} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${pn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_n=s.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${L.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${I.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,vn=s.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,yn=s.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${L.agentLabelFg};
`,bn=s.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${I.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.agentBubbleFg};
`,xn=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,Sn=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${L.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${L.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${fn} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>mn+e*hn}ms;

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
`,Cn=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,wn=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${L.inputFocusBorder};
  border-radius: 30px;
  background: ${I.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.inputPlaceholderFg};
`,Tn=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${L.emphasisFg};
  color: ${I.white};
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
`,En=[`Do you accept used returns?`,`How do I start an exchange?`];function Dn({onClose:e}){return(0,F.jsx)(z,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(ln,{children:[(0,F.jsx)(B,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,F.jsx)(V,{children:`The more knowledge, the more it can answer.`})]}),(0,F.jsxs)(un,{children:[(0,F.jsxs)(gn,{children:[(0,F.jsx)(_n,{"aria-hidden":`true`}),(0,F.jsxs)(vn,{children:[(0,F.jsx)(yn,{children:`AI agent`}),(0,F.jsx)(bn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(xn,{children:En.map((e,t)=>(0,F.jsx)(Sn,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Cn,{children:[(0,F.jsx)(wn,{children:`Ask AI agent a question`}),(0,F.jsx)(Tn,{type:`button`,children:`Send`})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,F.jsx)(j,{})]}),(0,F.jsx)(H,{type:`button`,onClick:e,children:`Done`})]})]})})}var On=s.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,kn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,An=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,jn=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Mn=s.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${I.grey[100]};
  border-radius: 4px;
`,Nn=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Pn=s.div`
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
`,Fn=s.div`
  padding-left: 28px;
`;function In({onClose:e}){let[t,n]=(0,P.useState)(`gmail`),[r,i]=(0,P.useState)(!0);return(0,F.jsx)(z,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(On,{children:[(0,F.jsxs)(kn,{children:[(0,F.jsx)(B,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,F.jsx)(V,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,F.jsxs)(An,{children:[(0,F.jsx)(jn,{children:`Choose your support email provider`}),(0,F.jsxs)(Mn,{children:[(0,F.jsxs)(Nn,{children:[(0,F.jsx)(k,{children:(0,F.jsx)(ne,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,F.jsx)(A,{children:`Gmail`})})}),t===`gmail`&&(0,F.jsx)(Fn,{children:(0,F.jsx)(k,{children:(0,F.jsx)(x,{checked:r,onChange:e=>i(e.target.checked),children:(0,F.jsx)(A,{children:`Create tickets from last 50 emails`})})})})]}),(0,F.jsx)(Pn,{children:(0,F.jsx)(`img`,{src:te,alt:``})})]}),(0,F.jsxs)(Mn,{children:[(0,F.jsx)(Nn,{children:(0,F.jsx)(k,{children:(0,F.jsx)(ne,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,F.jsx)(A,{children:`Microsoft Exchange`})})})}),(0,F.jsx)(Pn,{children:(0,F.jsx)(`img`,{src:ye,alt:``})})]}),(0,F.jsx)(Mn,{children:(0,F.jsx)(Nn,{children:(0,F.jsx)(k,{children:(0,F.jsxs)(ne,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,F.jsx)(A,{children:`Another email`}),(0,F.jsx)(b,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(Qe,{type:`button`,onClick:e,children:`Close`}),(0,F.jsx)($e,{type:`button`,onClick:e,children:`Next`})]})]})})}var Ln=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Rn=s.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,zn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Bn=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Vn=s.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${I.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Hn=s.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${I.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Un=s.button`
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
`,Wn=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`;function Gn({onClose:e}){return(0,F.jsx)(z,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(Ln,{children:[(0,F.jsxs)(kn,{children:[(0,F.jsx)(B,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,F.jsx)(V,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,F.jsxs)(Rn,{children:[(0,F.jsxs)(zn,{children:[(0,F.jsx)(Wn,{children:`Send an email invite`}),(0,F.jsx)(Vn,{type:`email`,"aria-label":`Send an email invite`})]}),(0,F.jsxs)(zn,{children:[(0,F.jsxs)(Bn,{children:[(0,F.jsx)(Wn,{children:`Give them a role`}),(0,F.jsx)(y,{"aria-hidden":`true`,width:16,height:16})]}),(0,F.jsxs)(Hn,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,F.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,F.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,F.jsx)(Un,{type:`button`,children:`+ Add`})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(Qe,{type:`button`,onClick:e,children:`Close`}),(0,F.jsx)($e,{type:`button`,onClick:e,children:`Invite`})]})]})})}var Kn={primary:`#191919`,desc:`#797979`},qn=s.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,Jn=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,Yn=s.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.titleFg};
`,Xn=s.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,Zn=s.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${L.cardBorder};
  border-radius: 8px;
  background: ${I.white};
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
`,Qn=s.div`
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
    color: ${L.titleFg};
  }
`,$n=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,er=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${Kn.primary};
`,tr=s.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Kn.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,nr=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${I.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,rr=s.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,ir=s.button`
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
`,ar=s(ir)`
  border: none;
  background: transparent;
  color: ${L.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,or=s(ir)`
  border: none;
  background: ${L.emphasisFg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`,sr=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:m},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:ce},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:T},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:_},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:v}];function cr({onClose:e}){return(0,F.jsx)(z,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(qn,{children:[(0,F.jsxs)(Jn,{children:[(0,F.jsx)(Yn,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,F.jsx)(V,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,F.jsx)(Xn,{children:sr.map(e=>(0,F.jsxs)(Zn,{type:`button`,children:[(0,F.jsx)(Qn,{children:e.icon===`file`?(0,F.jsx)(ae,{"aria-hidden":`true`}):(0,F.jsx)(`img`,{src:e.img,alt:``})}),(0,F.jsxs)($n,{children:[(0,F.jsx)(er,{children:e.title}),(0,F.jsx)(tr,{children:e.desc})]})]},e.id))})]}),(0,F.jsxs)(nr,{children:[(0,F.jsx)(ar,{type:`button`,onClick:e,children:`Cancel`}),(0,F.jsxs)(rr,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,F.jsx)(j,{})]}),(0,F.jsx)(or,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var lr=544,ur=433,dr=433,fr=866,G=`cubic-bezier(0.16, 1, 0.3, 1)`,pr=1e3,mr=620,hr=c`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,gr=s.div`
  width: 100%;
  animation: ${hr} 0.32s ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_r=s.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,vr=s.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?ur:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${I.white};
  border-right: 1px solid ${L.subtleBorder};
  transition: width 0.44s ${G}, opacity 0.32s ${G},
    transform 0.44s ${G};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${L.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,yr=s.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${ur}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,br=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,xr=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Sr=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Cr=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,wr=s.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${L.subtleBorder};
  background: ${I.white};
`,Tr=s.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Er=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Dr=s.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${I.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Or=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,kr=s.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${L.subtleBorder};
  border-radius: 12px;
  background: ${I.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,Ar=s.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,jr=s.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Mr=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Nr=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Pr=s.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${L.titleFg};
`,Fr=s.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${L.emphasisFg};
  color: ${I.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Ir=s.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${L.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${L.emphasisFg};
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
`,Lr=s(ln)`
  gap: 4px;
`,Rr=c`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,zr=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Br=s(gn)`
  animation: ${Rr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${pn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vr=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${zr} 0.4s ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Hr=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?dr:lr}px;
  transition: width 0.44s ${G};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ur=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${L.blueBg};
  min-height: 560px;
`,Wr=s.div`
  padding: 40px 24px 0;
`,Gr=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${I.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,Kr=s.div`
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
`,qr=s(un)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${G};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 20px 60px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Jr=s(V)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${G}, transform 0.32s ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Yr=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Xr=s.div`
  overflow: hidden;
  min-height: 0;
`,Zr=s.div`
  flex: 1 1 auto;
  min-height: 12px;
`,Qr=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,$r=s(Sn)`
  animation-delay: ${({$index:e})=>e*hn}ms;
`,ei=200,ti=600,ni=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:ee},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:w},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:se}];function ri({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,P.useState)(!1),[s,c]=(0,P.useState)(`professional`),[l,u]=(0,P.useState)(!1),[d,f]=(0,P.useState)(!1),[p,m]=(0,P.useState)(!1),h=(0,P.useRef)(0);return(0,P.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,P.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),ei),window.setTimeout(()=>f(!0),ti)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,F.jsx)(z,{width:p?i??pr:a?fr:lr,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),mr),!0))};return p?(0,F.jsx)(gr,{ref:n,children:r?(0,F.jsx)(r,{}):(0,F.jsx)(re,{})}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(_r,{children:[(0,F.jsxs)(vr,{$open:a,"aria-hidden":!a,children:[(0,F.jsxs)(yr,{children:[(0,F.jsxs)(br,{children:[(0,F.jsx)(B,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,F.jsx)(V,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,F.jsxs)(xr,{children:[(0,F.jsx)(Sr,{children:`Customize tone and voice`}),(0,F.jsxs)(Cr,{children:[(0,F.jsxs)(Tr,{children:[(0,F.jsx)(Er,{children:`AI agent name`}),(0,F.jsx)(Dr,{children:`AI agent`})]}),(0,F.jsxs)(Tr,{$gap:12,children:[(0,F.jsx)(Er,{children:`Conversation style`}),(0,F.jsx)(Or,{children:ni.map(e=>(0,F.jsxs)(kr,{children:[(0,F.jsx)(Ar,{"aria-hidden":`true`,children:(0,F.jsx)(jr,{src:e.img,alt:``})}),(0,F.jsxs)(Mr,{children:[(0,F.jsx)(Nr,{children:e.title}),e.sub&&(0,F.jsx)(Pr,{children:e.sub})]}),s===e.id?(0,F.jsxs)(Fr,{children:[(0,F.jsx)(E,{"aria-hidden":`true`}),`Selected`]}):(0,F.jsx)(Ir,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,F.jsx)(wr,{children:(0,F.jsx)(H,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,F.jsx)(Hr,{$expanded:a,children:a?(0,F.jsxs)(Ur,{children:[(0,F.jsx)(Wr,{children:(0,F.jsx)(Gr,{children:`Ask your AI agent questions`})}),(0,F.jsxs)(Kr,{children:[(0,F.jsxs)(Br,{children:[(0,F.jsx)(_n,{"aria-hidden":`true`}),(0,F.jsxs)(vn,{children:[(0,F.jsx)(yn,{children:`AI agent`}),(0,F.jsx)(bn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(Zr,{"aria-hidden":`true`}),(0,F.jsx)(Yr,{$open:d,children:(0,F.jsx)(Xr,{children:(0,F.jsxs)(Vr,{children:[(0,F.jsx)(Qr,{children:En.map((e,t)=>(0,F.jsx)($r,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Cn,{children:[(0,F.jsx)(wn,{children:`Ask AI agent a question`}),(0,F.jsx)(Tn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Lr,{children:[(0,F.jsx)(B,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,F.jsx)(Jr,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,F.jsxs)(qr,{$compact:!d,children:[(0,F.jsxs)(Br,{children:[(0,F.jsx)(_n,{"aria-hidden":`true`}),(0,F.jsxs)(vn,{children:[(0,F.jsx)(yn,{children:`AI agent`}),(0,F.jsx)(bn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(Zr,{"aria-hidden":`true`}),(0,F.jsx)(Yr,{$open:d,children:(0,F.jsx)(Xr,{children:(0,F.jsxs)(Vr,{children:[(0,F.jsx)(Qr,{children:En.map((e,t)=>(0,F.jsx)($r,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Cn,{children:[(0,F.jsx)(wn,{children:`Ask AI agent a question`}),(0,F.jsx)(Tn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,F.jsxs)(W,{children:[(0,F.jsx)(U,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,F.jsx)(H,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var ii=s.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;s.div`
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
`;var ai=s.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,oi=s.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;s.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,s.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${L.successBg};
  color: ${I.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`;var si=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${L.emphasisFg};
  color: ${I.white};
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
`,ci=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
  width: 370px;
  max-width: 100%;
  padding: 48px 40px;

  @media (max-width: 900px) {
    width: 100%;
    padding: 40px 32px;
  }
`,li=s.img`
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
`;function ui({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,F.jsx)(z,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(ii,{children:[(0,F.jsxs)(ci,{children:[(0,F.jsx)(B,{id:`v4-completion-title`,children:`You've seen what Zendesk can do`}),(0,F.jsx)(V,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,F.jsxs)(ai,{"aria-hidden":`true`,children:[(0,F.jsx)(oi,{}),(0,F.jsx)(li,{src:g,alt:``})]})]}),(0,F.jsxs)(W,{style:{justifyContent:`flex-end`,gap:12,padding:`24px 48px 24px 40px`},children:[(0,F.jsx)(H,{type:`button`,onClick:e,children:`See plan options`}),(0,F.jsx)(si,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var di=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,fi=s.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${L.emphasisFg};
`,pi=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,mi=s.div`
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
`,hi=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?I.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,gi=s.div`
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
`,_i=s.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.emphasisFg};
`,vi=s.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,yi=s.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${L.emphasisFg};
`,bi=s.div`
  font-size: 12px;
  line-height: 16px;
  color: ${L.emphasisFg};
`,xi=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${L.emphasisFg};
  color: ${I.white};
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
`,Si=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Ci=s.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,wi=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Ti=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ei=s.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Di=s.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${L.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${L.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,Oi=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,ki=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${L.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ai=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function ji({onNotNow:e,onClose:t}){return(0,F.jsx)(z,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(di,{children:[(0,F.jsx)(fi,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,F.jsx)(pi,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,F.jsx)(mi,{children:Ai.map(e=>(0,F.jsxs)(hi,{$recommended:e.recommended,children:[e.tag&&(0,F.jsx)(gi,{children:e.tag}),(0,F.jsx)(_i,{children:e.name}),(0,F.jsxs)(vi,{children:[(0,F.jsx)(yi,{children:e.price}),(0,F.jsxs)(bi,{children:[`per agent / month`,(0,F.jsx)(`br`,{}),`billed annually`]})]}),(0,F.jsx)(xi,{type:`button`,children:`Select plan`}),(0,F.jsx)(Si,{children:e.desc}),(0,F.jsx)(Ci,{}),(0,F.jsx)(wi,{children:e.featuresTitle}),(0,F.jsx)(Ti,{children:e.features.map(e=>(0,F.jsxs)(Ei,{children:[e.ai&&(0,F.jsxs)(Di,{children:[(0,F.jsx)(O,{}),`AI`]}),(0,F.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,F.jsxs)(Oi,{children:[(0,F.jsx)(U,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,F.jsx)(ki,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var K=l,q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Mi=K.white,Ni=K.white;K.white,K.white;var J=`cubic-bezier(0.16, 1, 0.3, 1)`,Pi=`cubic-bezier(0.33, 0, 0.2, 1)`,Y=360,Fi=720,Ii=1e3,Li=216,Ri=392,zi=`100%`,Bi=i`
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
`;var Vi=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Hi=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ui=560,Wi=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Gi=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ki=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,qi=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Ji=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Yi=s.article`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${K.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,Xi=s.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Zi=s.section`
  margin-bottom: 24px;
`,Qi=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,$i=s(p)`
  width: 18px;
  height: 18px;
  color: ${q.accent};
  flex-shrink: 0;
`,ea=s.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,ta=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${q.emphasis};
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
`;function na(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function ra({children:e}){let t=na();return(0,F.jsx)(ta,{type:`button`,onMouseMove:t,children:e})}var ia=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${q.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function aa({children:e,icon:t,...n}){let r=na();return(0,F.jsxs)(ta,{type:`button`,onMouseMove:r,...n,children:[t&&(0,F.jsx)(ia,{children:(0,F.jsx)(t,{"aria-hidden":`true`})}),e]})}var oa=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${K.white};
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
`;function sa({children:e,icon:t,...n}){return(0,F.jsxs)(oa,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,F.jsx)(t,{"aria-hidden":`true`}),e]})}var ca=s.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
`,la=s.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
`,ua=s.div`
  display: flex;
  flex: 0 0 300px;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 8px;
  width: 300px;
  height: 44px;

  @media (max-width: 768px) {
    flex-basis: auto;
    width: 100%;
    height: auto;
  }
`,da=s(Ne)`
  && {
    width: 300px;
    margin: 0;

    @media (max-width: 768px) {
      width: 100%;
    }
  }
`,fa=s(ve)`
  && {
    margin: 0;
    color: ${q.eyebrowFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,pa=s.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${K.white};
  border: 1px solid ${q.cardBorder};
  border-radius: 16px;
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,ma=s.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: min-content;
  display: flex;
  flex-direction: column;
  background: ${K.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
  }
`,ha=s.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,ga=s.div`
  position: absolute;
  left: 0;
  width: ${zi};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Ni:Mi};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${Y}ms ${J},
    height ${Y}ms ${J};

  ${({$wiping:e})=>e&&t`
      animation: ${Vi} ${Fi}ms ${Pi} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,_a=s.li`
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
    ${({$open:e})=>e?q.inputBorder:q.cardBorder};
  isolation: isolate;
  background: ${({$open:e})=>e?K.white:`transparent`};

  /* Closed rows stay opaque white so the glow cannot show through. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({$open:e})=>e?`transparent`:K.white};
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
    padding: 16px;
    min-height: auto;
  }
`,va=s.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${Li}px;
  height: ${Li}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,ya=s.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${Li}px;
  height: ${Li}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,ba=s.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${q.linkFg};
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
`,xa=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${Hi} ${Y}ms ${J} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Sa=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${Y}ms ${J};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ca=s.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
`,wa=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${Hi} ${Y}ms ${J} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ta=s.span`
  display: inline-flex;
  transition: transform ${Y}ms ${J};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ea=s.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Da=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Oa=s.button`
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
    color: ${({$done:e})=>e?q.successFg:K.grey[600]};
  }

  ${({$done:e})=>e&&t`
      animation: ${Ji} 0.32s ${J} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,ka=s.button`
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
  color: ${K.grey[600]};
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
`,Aa=s.button`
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
`,ja=s(Aa)`
  height: 40px;
  padding: 10px 16px;
  background: ${q.emphasis};
  color: ${K.white};
`,Ma=s(Aa)`
  background: transparent;
  color: ${q.emphasis};
`,Na=s.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${K.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${q.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Pa=s.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Fa=s.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
  white-space: nowrap;
`,Ia=s.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${q.eyebrowFg};
  white-space: nowrap;
`,La=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ra=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,za=s.div`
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
  background: ${K.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?t`
          ${Ra} 0.22s ease-in both
        `:t`
          ${La} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ba=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${q.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Va=s.div`
  flex: 1 1 0;
  min-width: 0;
`,Ha=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.successFg};
`,Ua=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,Wa=s.button`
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
  color: ${K.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,Ga=3200,Ka=220;function qa({onDismiss:e}){let[t,n]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Ga);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Ka);return()=>window.clearTimeout(n)},[t,e]),(0,F.jsxs)(za,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,F.jsx)(Ba,{"aria-hidden":`true`,children:(0,F.jsx)(S,{})}),(0,F.jsxs)(Va,{children:[(0,F.jsx)(Ha,{children:`Copied email to clipboard`}),(0,F.jsx)(Ua,{children:`Send an email to see how your support is shaping up`})]}),(0,F.jsx)(Wa,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,F.jsx)(N,{})})]})}var Ja={primary:ja,basic:Ma};function Ya(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,F.jsx)(sa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,F.jsx)(aa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,F.jsxs)(Na,{type:`button`,onClick:e.onClick,...t,children:[(0,F.jsx)(Te,{"aria-hidden":`true`}),(0,F.jsxs)(Pa,{children:[(0,F.jsx)(Fa,{children:e.label}),(0,F.jsx)(Ia,{children:e.sublabel})]})]},e.label);let n=Ja[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,F.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,F.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,F.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Xa(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,F.jsxs)(Qa,{children:[t&&(0,F.jsxs)($a,{children:[(0,F.jsx)(eo,{children:`For admins like you`}),Ya(t)]}),n&&(0,F.jsxs)($a,{children:[(0,F.jsx)(eo,{children:`For your team`}),Ya(n)]})]})}var Za=(0,P.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(0,F.jsxs)(Da,{"data-accordion-chrome":!0,$open:t,children:[t?(0,F.jsx)(M,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,F.jsx)(le,{tag:`h3`,style:{margin:0,color:q.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,F.jsx)(ve,{style:{margin:0,color:q.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,F.jsxs)(_a,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,F.jsx)(ya,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,F.jsxs)(Ea,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,F.jsx)(Oa,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,F.jsx)(C,{"aria-hidden":`true`}):(0,F.jsx)(De,{"aria-hidden":`true`})}),p,(0,F.jsx)(ka,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,F.jsx)(Ta,{$open:t,"aria-hidden":`true`,children:(0,F.jsx)(ue,{})})})]}),(0,F.jsx)(Sa,{$open:t,children:(0,F.jsxs)(Ca,{children:[t&&s.length>0&&(0,F.jsx)(wa,{children:c===`copilot-columns`?Xa(s):s.map(e=>Ya(e))}),t&&(0,F.jsx)(xa,{children:(0,F.jsx)(ba,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),Qa=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,$a=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,eo=s.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,to=s.aside`
  position: relative;
  flex: 0 0 ${Ri}px;
  width: ${Ri}px;
  min-width: ${Ri}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border-left: 1px solid ${q.visualBorder};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid ${q.visualBorder};
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,no=s.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Ui}ms ${J}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ro=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,io=s.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?t`${e} ${Y}ms ${J} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function ao(e,t){return e&&t?q.green100:q.blue200}var oo=[`What can admin copilot do?`,`Help me get started`],so=e=>`./${e}`,co={"ai-agent":so(`animation-transparent.gif`),knowledge:so(`animation-bubbles-knowledge-transparent.gif`),copilot:so(`animation-tickets.gif`),ticket:so(`animation-email-typing.gif`),team:so(`animation-avatars.gif`),default:ke},lo={"ai-agent":`AI agent answering customer questions`,knowledge:`AI agent icon for knowledge and consistent answers`,copilot:`Agent drafting a ticket reply with AI assistance`,ticket:`Connect email and send a support message`,team:`Teammates joining the trial one by one`},uo=`support@joescoffee.zendesk.com`;function fo(e){return e?[{label:`Ask AI agent customer questions`,icon:Oe,variant:`primary`}]:[{label:`Create an AI agent`,icon:Oe,variant:`primary`}]}function po(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function mo(e,t=!1){return e.id===`ai-agent`?po(t):e.description}var X=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Oe,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Ee,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:p,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:j,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:Ce,variant:`primary`},{label:`Share support email`,sublabel:uo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:we,variant:`primary`}]}],ho=X.length;function go(e){return e?X.findIndex(t=>t.id===e):-1}function _o(e){return e===`knowledge`}function vo(e){return e===`copilot`}var Z=`idle`;function yo(e,t){return e&&t?t:Z}function bo(e){return e===Z?Ae:co[e]||co.default}function xo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function So({aiGlowOpen:e,openRowDone:t}){return e?(0,F.jsx)(va,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:t?je:Me,alt:``})}):null}function Co({taskId:e,active:t,done:n}){let r=yo(t,e),i=(0,P.useRef)(r),a=(0,P.useRef)(!0),[o,s]=(0,P.useState)(!1),[c,l]=(0,P.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,P.useEffect)(()=>{s(!0)},[]),(0,P.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=go(e===Z?null:e),n=go(r===Z?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Z});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},Y);return()=>window.clearTimeout(s)},[r]);let u=ao(t,n),d=c.incomingVisualKey??r,f=d===Z,p=_o(d),m=vo(d),h=c.direction>0?Wi:Gi,g=c.direction>0?Ki:qi;return(0,F.jsxs)(to,{"aria-label":`Task preview`,children:[(0,F.jsx)(no,{$color:u,$animate:o}),(0,F.jsxs)(ro,{children:[c.outgoingVisualKey&&(0,F.jsx)(io,{$layered:!0,$idleVisual:c.outgoingVisualKey===Z,$copilotVisual:vo(c.outgoingVisualKey),$knowledgeVisual:_o(c.outgoingVisualKey),$animation:g,src:bo(c.outgoingVisualKey),alt:``}),d&&(0,F.jsx)(io,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:bo(d),alt:f?``:lo[d]??``})]})]})}function wo(){let e=X[0];return(0,F.jsx)(ha,{children:(0,F.jsx)(Za,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:mo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function To({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,P.useRef)(e).current,a=r&&!i,[o,s]=(0,P.useState)(()=>r?null:X[0].id),[c,l]=(0,P.useState)({}),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(!1),g=(0,P.useRef)(c),_=(0,P.useRef)(0),v=(0,P.useRef)(null),[y,b]=(0,P.useState)(null),[x,S]=(0,P.useState)(null),C=(0,P.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),w=(0,P.useCallback)(()=>{let e=v.current,{openRowGradient:t,aiGlowOpen:n}=xo(e,o);b(t),S(n)},[o]);(0,P.useEffect)(()=>{g.current=c},[c]),(0,P.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,P.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),Fi);return()=>window.clearTimeout(e)},[u]),(0,P.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let ee=o?C(o):!1,T=e=>{s(t=>t===e?null:e)},E=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=X.findIndex(t=>t.id===e),r=[...X.slice(n+1),...X.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},Ii)},D=X.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),O=D===ho,[te,k]=(0,P.useState)(!1),[ne,A]=(0,P.useState)(!1),[j,re]=(0,P.useState)(!1),ie=(0,P.useRef)(!1);(0,P.useEffect)(()=>{O&&!ie.current&&(ie.current=!0,k(!0))},[O]);let ae=(0,P.useCallback)(()=>{k(!1),A(!0)},[]),oe=(0,P.useCallback)(()=>{k(!1),re(!0)},[]),se=(0,P.useCallback)(()=>{A(!1),k(!0)},[]),ce=(0,P.useCallback)(()=>{A(!1),re(!0)},[]);(0,P.useLayoutEffect)(()=>{w();let e=v.current;if(!e)return;let t=o?e.querySelector(`[data-v7-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(w);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,w),()=>{n.disconnect(),window.removeEventListener(`resize`,w)}},[o,w,i,t,u,c]);let ue=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(uo)}catch{let e=document.createElement(`textarea`);e.value=uo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),de=(0,P.useCallback)(()=>h(!1),[]),fe=(e,t=!1)=>(e.id===`ai-agent`?fo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:ue}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),pe=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,F.jsx)(Za,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:mo(e,!1),actions:fe(e,!1),actionsLayout:e.layout,onToggle:()=>T(e.id),onToggleDone:t=>E(e.id,t)},e.id);if(s&&i)return(0,F.jsx)(Za,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:mo(e,!0),actions:fe(e,!0),actionsLayout:e.layout,onToggle:()=>T(e.id),onToggleDone:t=>E(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?C(`ai-agent`):!!c[e.id];return(0,F.jsx)(Za,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:mo(e,d),actions:fe(e,d),actionsLayout:e.layout,onToggle:()=>T(e.id),onToggleDone:t=>E(e.id,t)},e.id)},me=a&&o===`ai-agent`,he=me?`ai-agent`:o,ge=me||!a&&!!o,_e=me?!1:he?C(he):!1;return j?(0,F.jsx)(is,{}):(0,F.jsxs)(Yi,{"aria-labelledby":`launchpad-heading`,children:[(0,F.jsx)(Bi,{}),(0,F.jsx)(ko,{}),(0,F.jsx)(Ao,{}),(0,F.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,F.jsxs)(ca,{children:[(0,F.jsxs)(la,{children:[(0,F.jsx)(M,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:q.emphasis},children:`Set up your trial essentials`}),(0,F.jsx)(le,{style:{margin:0,color:q.eyebrowFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.`})]}),(0,F.jsxs)(ua,{children:[(0,F.jsxs)(fa,{children:[D,` of `,ho,` completed`]}),(0,F.jsx)(da,{size:`large`,color:q.successFg,value:D/ho*100,"aria-label":`Trial essentials completed`})]})]}),(0,F.jsxs)(pa,{children:[(0,F.jsxs)(ma,{ref:v,children:[(0,F.jsx)(So,{aiGlowOpen:x,openRowDone:ee}),y&&u===o&&(0,F.jsx)(ga,{$top:y.top,$height:y.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,F.jsx)(ha,{"data-v7-accordion":!0,children:X.map(e=>pe(e))})]}),(0,F.jsx)(Co,{taskId:he,active:ge,done:_e})]})]}),f===`articles`&&(0,F.jsx)(cn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,F.jsx)(cr,{onClose:()=>p(null)}),f===`ask-agent`&&(0,F.jsx)(Dn,{onClose:()=>p(null)}),f===`connect-email`&&(0,F.jsx)(In,{onClose:()=>p(null)}),f===`invite-team`&&(0,F.jsx)(Gn,{onClose:()=>p(null)}),te&&!ne&&(0,F.jsx)(ui,{onSeePlans:ae,onKeepExploring:oe,onClose:()=>k(!1)}),ne&&(0,F.jsx)(ji,{onNotNow:ce,onClose:se}),m&&(0,Pe.createPortal)((0,F.jsx)(qa,{onDismiss:de}),document.body)]})}var Eo=()=>Object.fromEntries(X.map(e=>[e.id,!0]));function Do(){let[e,t]=(0,P.useState)(null),[n,r]=(0,P.useState)(Eo),[i,a]=(0,P.useState)(null),[o,s]=(0,P.useState)(null),[c,l]=(0,P.useState)(!1),u=(0,P.useRef)(null),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(null),h=(0,P.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=xo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,P.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Fi);return()=>window.clearTimeout(e)},[i]),(0,P.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(uo)}catch{let e=document.createElement(`textarea`);e.value=uo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,P.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?fo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Bi,{}),(0,F.jsxs)(pa,{children:[(0,F.jsxs)(ma,{ref:u,children:[(0,F.jsx)(So,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,F.jsx)(ga,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,F.jsx)(ha,{"data-v7-accordion":!0,children:X.map(t=>{let r=!!n[t.id];return(0,F.jsx)(Za,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:mo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,F.jsx)(Co,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,F.jsx)(cn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,F.jsx)(cr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,F.jsx)(Dn,{onClose:()=>s(null)}),o===`connect-email`&&(0,F.jsx)(In,{onClose:()=>s(null)}),o===`invite-team`&&(0,F.jsx)(Gn,{onClose:()=>s(null)}),c&&(0,Pe.createPortal)((0,F.jsx)(qa,{onDismiss:b}),document.body)]})}var Oo=Yi;function ko(){return(0,F.jsxs)(Xi,{children:[(0,F.jsx)(ve,{style:{margin:0,color:q.eyebrowFg},children:`Launchpad`}),(0,F.jsx)(he,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:q.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function Ao(){return(0,F.jsxs)(Zi,{children:[(0,F.jsxs)(Qi,{children:[(0,F.jsx)(M,{tag:`h2`,style:{margin:0,color:q.defaultFg},children:`Get help from admin copilot`}),(0,F.jsx)($i,{"aria-hidden":`true`})]}),(0,F.jsx)(ea,{children:oo.map(e=>(0,F.jsx)(`li`,{children:(0,F.jsx)(ra,{children:e})},e))})]})}var jo=l,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},Mo=1800,No=110,Po=`cubic-bezier(0.16, 1, 0.3, 1)`,Fo=392,Io=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Lo=s.section`
  animation: ${Io} 0.55s ${Po} both;
  animation-delay: ${({$index:e=0})=>e*No}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ro=s.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,zo=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Bo=s.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${jo.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,Vo=s.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Ho=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Uo=s.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,Wo=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Go=s.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,Ko=s.button`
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
`,qo=s.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${jo.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Jo=s.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${jo.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,Yo=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Xo=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Zo=s(ve)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Qo=s.button`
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
  color: ${jo.grey[600]};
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
`,$o=s.div`
  flex: 0 0 ${Fo}px;
  width: ${Fo}px;
  min-width: ${Fo}px;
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
`,es=[`{More stuff}`,`Trial essentials`];es[0];var ts=es[1],ns=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function rs(){let[e,t]=(0,P.useState)(es[0]);return(0,F.jsxs)(Oo,{"aria-label":`Launchpad`,children:[(0,F.jsx)(Lo,{$index:0,children:(0,F.jsx)(ko,{})}),(0,F.jsxs)(Ro,{children:[(0,F.jsx)(Lo,{$index:1,children:(0,F.jsx)(Ao,{})}),(0,F.jsx)(Lo,{$index:2,children:(0,F.jsxs)(zo,{children:[(0,F.jsx)(M,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,F.jsxs)(Bo,{children:[(0,F.jsx)(Vo,{children:(0,F.jsx)(de,{"aria-hidden":`true`})}),(0,F.jsxs)(Ho,{children:[(0,F.jsx)(le,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,F.jsx)(le,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,F.jsx)(Lo,{$index:3,children:(0,F.jsxs)(zo,{children:[(0,F.jsx)(Uo,{children:(0,F.jsxs)(Wo,{children:[(0,F.jsx)(M,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,F.jsx)(ve,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,F.jsx)(Go,{role:`tablist`,children:es.map(n=>(0,F.jsx)(Ko,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===ts?(0,F.jsx)(Do,{}):(0,F.jsxs)(qo,{children:[(0,F.jsx)(Jo,{children:ns.map(e=>(0,F.jsxs)(Yo,{children:[(0,F.jsxs)(Xo,{children:[(0,F.jsx)(le,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,F.jsx)(Zo,{children:e.subtitle})]}),(0,F.jsx)(Qo,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,F.jsx)(ue,{"aria-hidden":`true`})})]},e.id))}),(0,F.jsx)($o,{"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:ke,alt:``})})]})]})})]})]})}function is(){let[e,t]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),Mo);return()=>window.clearTimeout(e)},[]),e?(0,F.jsx)(rs,{}):(0,F.jsx)(pe,{})}var as=l,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},os=[()=>`Setting up support channels for your customers`,e=>`Finding the best content from ${e}`,()=>`Creating views and ticket fields related to your business`,()=>`Configuring your AI agent`],ss={normal:{initialDelay:250,revealStagger:1100,spin:850},reduced:{initialDelay:20,revealStagger:70,spin:90}};function cs(e){let t=e.trim();if(!t)return`your website`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./,``)||t}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./,``).replace(/\/.*$/,``)}}var ls=c`
  from { opacity: 0; }
  to { opacity: 1; }
`,us=c`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,ds=s.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 40px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow-y: auto;
  animation: ${ls} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fs=s.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${as.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${us} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ps=s.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,ms=s.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  gap: 24px;
  padding: 48px 40px 32px;

  @media (max-width: 480px) {
    gap: 16px;
    padding: 24px 20px 16px;
  }
`;s.span`
  display: inline-flex;
  color: ${$.logoFg};

  svg {
    width: 30px;
    height: 30px;
  }
`;var hs=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,gs=s.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,_s=s.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,vs=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,ys=s.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,bs=s.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${as.white};
  color: ${$.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${$.placeholderFg};
  }

  &:hover {
    border-color: #c2c8cc;
  }

  &:focus {
    border-color: ${$.inputFocusBorder};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }
`,xs=s.button`
  align-self: flex-start;
  margin-top: 4px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${$.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,Ss=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,Cs=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${$.linkFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(31, 115, 183, 0.08);
  }
`,ws=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${as.white};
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
`,Ts=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 52%;
  min-width: 0;
  padding: 30px;
  background: ${$.heroGradient};

  @media (max-width: 860px) {
    display: none;
  }
`,Es=s.div`
  width: 100%;
  max-width: 370px;
  aspect-ratio: 370 / 494;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);

  @media (max-width: 860px) {
    max-width: 320px;
    aspect-ratio: 16 / 10;
  }
`,Ds=s(Es)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,Os=s.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,ks=s.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${as.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${us} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,As=s.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${as.black};
`,js=s.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,Ms=c`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ns=s.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${Ms} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ps=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,Fs=c`
  to { transform: rotate(360deg); }
`,Is=s.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${$.spinnerTrack};
  border-top-color: ${$.successFg};
  animation: ${Fs} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ls=s.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,Rs=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};
`;function zs({domain:e,onComplete:t}){let n=os.map(t=>t(e)),[r,i]=(0,P.useState)(()=>n.map(()=>`hidden`)),a=(0,P.useRef)(t);return(0,P.useEffect)(()=>{a.current=t}),(0,P.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:t,revealStagger:r,spin:o}=e?ss.reduced:ss.normal;i(n.map(()=>`hidden`));let s=[];n.forEach((e,n)=>{let a=t+n*r;s.push(setTimeout(()=>{i(e=>{let t=[...e];return t[n]=`loading`,t})},a)),s.push(setTimeout(()=>{i(e=>{let t=[...e];return t[n]=`done`,t})},a+o))});let c=e?150:700,l=t+(n.length-1)*r+o+c;return s.push(setTimeout(()=>{a.current?.()},l)),()=>s.forEach(clearTimeout)},[e]),(0,F.jsxs)(ks,{role:`dialog`,"aria-labelledby":`trial-loading-title`,"aria-busy":`true`,children:[(0,F.jsx)(As,{id:`trial-loading-title`,children:`Setting up your Zendesk trial`}),(0,F.jsx)(js,{children:n.map((e,t)=>r[t]===`hidden`?null:(0,F.jsxs)(Ns,{children:[(0,F.jsx)(Ps,{"aria-hidden":`true`,children:r[t]===`done`?(0,F.jsx)(Ls,{children:(0,F.jsx)(be,{})}):(0,F.jsx)(Is,{})}),(0,F.jsx)(Rs,{children:e})]},e))})]})}function Bs({onComplete:e,onSkip:t}){let[n,r]=(0,P.useState)(`joescoffee.com`),[i,a]=(0,P.useState)(`welcome`),o=()=>{n.trim()&&a(`loading`)};return i===`loading`?(0,Pe.createPortal)((0,F.jsx)(ds,{children:(0,F.jsx)(zs,{domain:cs(n),onComplete:e})}),document.body):(0,Pe.createPortal)((0,F.jsx)(ds,{children:(0,F.jsxs)(fs,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,F.jsxs)(ps,{children:[(0,F.jsxs)(ms,{children:[(0,F.jsxs)(hs,{children:[(0,F.jsx)(gs,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,F.jsx)(Ds,{children:(0,F.jsx)(Os,{src:xe,alt:`Two people smiling while looking at a phone together`})}),(0,F.jsx)(_s,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,F.jsxs)(vs,{children:[(0,F.jsx)(ys,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,F.jsx)(bs,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),o())},autoFocus:!0}),(0,F.jsx)(xs,{type:`button`,children:`Add content manually`})]})]}),(0,F.jsxs)(Ss,{children:[(0,F.jsx)(Cs,{type:`button`,onClick:t,children:`Skip`}),(0,F.jsx)(ws,{type:`button`,onClick:o,children:`Next`})]})]}),(0,F.jsx)(Ts,{children:(0,F.jsx)(Es,{children:(0,F.jsx)(Os,{src:xe,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Vs={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Hs(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Us=i`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
  }

  #root {
    height: 100dvh;
  }
`,Ws=s.a`
  position: absolute;
  left: 12px;
  top: 12px;
  z-index: 2000;
  padding: 10px 14px;
  border-radius: 8px;
  background: #2f3130;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;

  &:not(:focus) {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    width: 1px;
    overflow: hidden;
    white-space: nowrap;
  }
`,Gs=s.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
`,Ks=s.header`
  flex-shrink: 0;
  max-width: 100%;
`,qs=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,Js=s.nav`
  display: flex;
  flex-shrink: 0;
`,Ys=s.main`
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
  padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px));

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
    padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px));
  }
`;function Xs(){let[e,t]=(0,P.useState)(0),[n,r]=(0,P.useState)(`admin-center`),[i,a]=(0,P.useState)(!1),[o,s]=Se(`welcome`),[c,l]=(0,P.useState)(0),[u,d]=(0,P.useState)(!1),[p,m]=(0,P.useState)(0),[h,g]=(0,P.useState)(null),[_,v]=(0,P.useState)(!0),[y,b]=(0,P.useState)(!1),x=(0,P.useRef)(null),S=(0,P.useRef)(null),C=e=>{r(e),t(0),a(!1)},w=()=>{d(!1),s(`launchpad`),l(e=>e+1)},ee=()=>{s(`launchpad`),d(!0)},T=()=>{d(!1)},E=()=>{m(e=>e+1),v(!1),b(!0)};(0,P.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=S.current;if(!e||!t||Hs()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),d(!1)},[y]);let D=(0,P.useCallback)(()=>{g(null),v(!0)},[]);return(0,F.jsxs)(f,{theme:Vs,children:[(0,F.jsx)(Us,{}),(0,F.jsxs)(Gs,{children:[(0,F.jsx)(Ws,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,F.jsx)(Ks,{children:(0,F.jsx)(fe,{currentProduct:n,onProductChange:C})}),(0,F.jsxs)(qs,{children:[(0,F.jsxs)(Js,{"aria-label":`Admin Center`,children:[(0,F.jsx)(me,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,F.jsx)(oe,{}),n===`ai-agents`&&i&&(0,F.jsx)(ie,{})]}),(0,F.jsx)(Ys,{id:`launchpad-main`,tabIndex:-1,children:(()=>{switch(o){case`welcome`:return(0,F.jsx)(Bs,{onComplete:ee,onSkip:w},c);case`post-trial`:return(0,F.jsx)(is,{},c);default:return(0,F.jsx)(To,{dropInKey:p,topSectionReady:_,firstSlotRef:S,welcomeActive:u},c)}})()})]}),u&&(0,F.jsx)(ri,{onClose:T,onComplete:E,cardRef:x,doneCard:wo,doneWidth:732}),h&&(0,F.jsx)(ge,{source:h.source,target:h.target,onDone:D,children:(0,F.jsx)(wo,{})})]})]})}(0,Fe.createRoot)(document.getElementById(`root`)).render((0,F.jsxs)(P.StrictMode,{children:[(0,F.jsx)(Xs,{}),(0,F.jsx)(d,{})]}));