import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,A as n,At as r,B as i,Bt as a,C as o,D as s,E as c,F as l,Ft as u,G as d,H as f,I as p,It as m,L as h,M as g,N as _,Nt as v,O as y,P as b,Pt as x,R as ee,S,T as C,U as w,V as T,Vt as E,W as D,Z as O,a as te,ct as k,dt as ne,et as re,ft as ie,gt as ae,ht as A,j as oe,jt as se,k as ce,lt as le,mt as ue,o as de,pt as j,r as fe,rt as M,t as pe,tt as me,ut as he,w as ge,z as N,zt as _e}from"./LaunchpadMainContent-BKNojq0D.js";import{t as ve}from"./ThemeProvider-FAVmpcBb.js";import{t as ye}from"./PrototypeNav-UGyE8lzA.js";import{t as be}from"./check-double-stroke-CBpw_n0M.js";import{t as xe}from"./trial-welcome-hero-BCnuSsLZ.js";import{a as Se,i as Ce,n as we,o as Te,r as Ee,s as De,t as Oe}from"./v2-launchpad-illustration-B9im1KaH.js";import{t as ke}from"./v5-idle-visual-DkYGowGR.js";import{n as Ae,t as je}from"./v6-ai-glow-open-BvWGDslq.js";import{t as Me}from"./Progress-CXIR0sBk.js";var Ne=e(a(),1),Pe=_e(),P=e(E()),F=ae(),Fe=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,F.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,F.jsx)(`title`,{id:t,children:e}):null,(0,F.jsx)(`path`,{fill:`currentColor`,d:`M5.61 3.312a.5.5 0 01.718-.69l.062.066 4 5a.5.5 0 01.054.542l-.054.082-4 5a.5.5 0 01-.83-.55l.05-.074L9.359 8l-3.75-4.688z`})]})),I=se,L={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Ie=v`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Le=v`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Re=v`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,ze=v`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Be=m.div`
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
  animation: ${({$closing:e,$instant:t})=>e?u`
          ${Le} 0.24s ease-in both
        `:t?`none`:u`
            ${Ie} 0.24s ease-out both
          `};

  @media (max-width: 768px) {
    padding: 16px 16px calc(96px + env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ve=m.div`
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
  animation: ${({$closing:e})=>e?u`
          ${ze} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:u`
          ${Re} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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
`,R=m.button`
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
`,He=240;function z({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1}){let[o,s]=(0,P.useState)(!1),c=e=>{let r=e===`complete`;s(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},He),!0))};return(0,P.useEffect)(()=>{let e=e=>{e.key===`Escape`&&c()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Ne.createPortal)((0,F.jsx)(Be,{$closing:o,$instant:a,onMouseDown:c,children:(0,F.jsx)(Ve,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:o,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(c):r})}),document.body)}var B=m.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.titleFg};
`,V=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Ue=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${L.headerBg};
  border-bottom: 1px solid ${L.cardBorder};
`,We=m.div`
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
`,Ge=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,H=m.button`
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
`,U=m.a`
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
`,W=m.div`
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
    ${({$singleRow:e})=>e&&u`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,Ke=m.button`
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
`,qe=m.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,Je=m.span`
  @media (max-width: 640px) {
    display: none;
  }
`,Ye=m.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,Xe=m.button`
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
`,Ze=m(Xe)`
  border: none;
  background: transparent;
  color: ${L.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Qe=m(Xe)`
  border: none;
  background: ${L.emphasisFg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`;m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${L.purpleBg};
  overflow-y: auto;
`,m.div`
  display: flex;
  flex-direction: column;
  background: ${I.white};
  border: 1px solid ${L.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var $e=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.grey[900]};
`,et=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,tt=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${L.cardBorder};
  border-radius: 4px;
  background: ${I.white};
`,nt=m.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,rt=m(h)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${L.successGreen};
`,it=m.button`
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
`,at=m.button`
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
`,ot=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function st(){return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($e,{children:`Start URLs`}),ot.map((e,t)=>(0,F.jsxs)(et,{children:[(0,F.jsxs)(tt,{children:[(0,F.jsx)(nt,{children:e}),(0,F.jsx)(rt,{"aria-label":`Valid`})]}),(0,F.jsx)(it,{type:`button`,"aria-label":`Remove URL`,children:(0,F.jsx)(N,{})})]},t)),(0,F.jsxs)(at,{type:`button`,children:[(0,F.jsx)(ee,{}),`Add URL`]})]})}var ct=m.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,lt=m.div`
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
`,ut=m.div`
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
`,dt=m.span`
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
`,ft=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,pt=m.button`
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
`,mt=m.span`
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
`,ht=m.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,gt=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,_t=m.div`
  display: flex;
  flex-direction: column;
`,vt=m.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${L.primaryFg};
  border-top: 1px solid ${L.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${I.white};
  overflow: hidden;
`,yt=m.div`
  max-height: 220px;
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,bt=m.button`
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
`,xt=m.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,St=m.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${L.bodyFg};
`,Ct=m.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,wt=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Tt=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Et=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Dt=m.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,Ot=m.span`
  font-size: 12px;
  line-height: 16px;
  color: ${L.statusFg};
`,kt=m.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${I.white};
  border: 1px solid ${L.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,At=m.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,jt=m.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?L.titleFg:L.bodyFg};
`;m.div`
  height: 20px;
`;var Mt=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${L.headerBg};
  border-top: 1px solid ${L.subtleBorder};
`,Nt=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Pt=m.button`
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
`,Ft=m(Pt)`
  border: 1px solid ${L.dangerFg};
  background: transparent;
  color: ${L.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,It=m(Pt)`
  border: none;
  background: transparent;
  color: ${L.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Lt=m(Pt)`
  border: none;
  background: ${L.successBg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`,Rt=m.input`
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
`,zt=m.textarea`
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
`,Bt=v`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,Vt=v`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,Ht=m.div`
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
  animation: ${({$closing:e})=>e?u`
          ${Vt} 0.22s ease-in both
        `:u`
          ${Bt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ut=m.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?L.successBg:I.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Wt=m.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?L.successBg:L.emphasisFg};
`,Gt=m.button`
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
`,Kt=3200,qt=220;function Jt({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,P.useState)(!1),a=e===`published`;return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),Kt);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,qt);return()=>window.clearTimeout(e)},[r,t]),(0,F.jsxs)(Ht,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,F.jsx)(Ut,{$published:a,children:a?(0,F.jsx)(p,{}):(0,F.jsx)(l,{})}),(0,F.jsx)(Wt,{$published:a,children:a?`Article published`:n}),(0,F.jsx)(Gt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,F.jsx)(N,{})})]})}var Yt=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,Xt=v`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Zt=v`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Qt=m.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?u`
          ${Zt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:u`
          ${Xt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,$t=m.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${L.bodyFg};
  text-align: center;
`,en=[{id:`a1`,title:`When can I visit in person?`,body:Yt,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],tn={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function nn(e,t){let n=en.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...tn,published:!0}:{...tn},...n]:n}function rn(e,t){return t===`knowledge`?`a1`:e?tn.id:`a1`}function an(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function on(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function sn({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let a=(0,P.useRef)(nn(n,r)),[o,s]=(0,P.useState)(a.current),[c,l]=(0,P.useState)(rn(n,r)),[u,d]=(0,P.useState)(`next`),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(!1),g=(0,P.useCallback)(()=>p(null),[]),_=(0,P.useRef)(!1),v=(0,P.useRef)(null),y=(0,P.useRef)(null);(0,P.useEffect)(()=>{if(_.current||!(o.length===0||o.every(e=>e.published)))return;_.current=!0,v.current={published:o.filter(e=>e.published).length,deleted:a.current.length-o.length};let e=window.setTimeout(()=>y.current?.(`complete`),900);return()=>window.clearTimeout(e)},[o]);let b=o.findIndex(e=>e.id===c),x=o[b]||o[0],ee=e=>{let t=o.findIndex(t=>t.id===e);t===-1||e===c||(d(t>b?`next`:`prev`),h(!1),l(e))},S=e=>s(t=>t.map(t=>t.id===c?{...t,...e}:t)),C=()=>{s(e=>e.map(e=>e.id===c?{...e,published:!0}:e)),p(`published`);let e=[...o.slice(b+1),...o.slice(0,b)].find(e=>e.id!==c&&!e.published);if(e){let t=o.findIndex(t=>t.id===e.id);d(t>b?`next`:`prev`),h(!1),l(e.id)}},w=()=>{if(x?.type===`crawler`)return;p(`deleted`),h(!1);let e=o[b+1]||o[b-1]||null;d(o[b+1]?`next`:`prev`),s(e=>e.filter(e=>e.id!==c)),e&&l(e.id)},T=r===`knowledge`,E=T?i:re,D=T?o.filter(e=>e.type!==`crawler`):o,te=D[D.findIndex(e=>e.id===c)+1]||null,k=(e,{accordion:t=!1}={})=>(0,F.jsxs)(pt,{type:`button`,$selected:e.id===c,$compactGap:T,$wide:t,$accordion:t,"aria-expanded":t?e.id===c:void 0,onClick:()=>ee(e.id),children:[(0,F.jsx)(We,{$bg:e.type===`crawler`?L.azureBg:L.greyIconBg,children:e.type===`crawler`?(0,F.jsx)(me,{}):(0,F.jsx)(E,{})}),(0,F.jsxs)(wt,{children:[(0,F.jsx)(Tt,{children:e.title}),(0,F.jsxs)(Et,{children:[(0,F.jsx)(Dt,{$published:on(e,r)}),(0,F.jsx)(Ot,{children:an(e,r)})]})]}),t&&(0,F.jsx)(mt,{$open:e.id===c,"aria-hidden":`true`,children:(0,F.jsx)(M,{})})]},e.id);return(0,F.jsx)(z,{width:T?640:1024,onClose:e,onComplete:()=>t?.(v.current),labelledBy:`review-articles-title`,children:e=>(y.current=e,(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),T?(0,F.jsxs)(ht,{children:[(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,F.jsx)(B,{id:`review-articles-title`,children:`Review knowledge`}),(0,F.jsx)(V,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,F.jsx)(gt,{children:D.map(e=>{let t=e.id===c;return(0,F.jsxs)(_t,{children:[k(e,{accordion:!0}),t&&(0,F.jsxs)(vt,{children:[(0,F.jsx)(yt,{children:e.type===`crawler`?(0,F.jsx)(st,{}):(0,F.jsx)(jt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(Ft,{type:`button`,onClick:w,children:`Archive`}),(0,F.jsx)(Nt,{children:(0,F.jsx)(Lt,{type:`button`,onClick:C,children:`Publish`})})]}),te&&(0,F.jsxs)(bt,{type:`button`,onClick:()=>ee(te.id),children:[(0,F.jsxs)(xt,{children:[(0,F.jsx)(St,{children:`Next article`}),(0,F.jsx)(Ct,{children:te.title})]}),(0,F.jsx)(Fe,{})]}),f&&(0,F.jsx)(Jt,{variant:f,removedLabel:`Article archived`,onDismiss:g},`${f}-${c}`)]})]},e.id)})})]}):(0,F.jsxs)(ct,{children:[(0,F.jsxs)(lt,{children:[(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,F.jsx)(B,{id:`review-articles-title`,children:T?`Review knowledge`:`Review articles`}),(0,F.jsx)(V,{children:T?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,F.jsx)(ft,{children:o.map(e=>k(e))})]}),(0,F.jsxs)(ut,{children:[(0,F.jsx)(dt,{children:x?.type===`crawler`?`Crawler content`:`Article content`}),(0,F.jsxs)(kt,{children:[x?(0,F.jsx)(Qt,{$direction:u,children:x.type===`crawler`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Ue,{children:[(0,F.jsx)(We,{$bg:L.azureBg,$size:40,$icon:16,children:(0,F.jsx)(me,{})}),(0,F.jsx)(Ge,{children:x.title})]}),(0,F.jsx)(At,{children:(0,F.jsx)(st,{})}),(0,F.jsx)(Mt,{children:(0,F.jsx)(Nt,{style:{marginLeft:`auto`},children:(0,F.jsx)(Lt,{type:`button`,onClick:C,children:`Done`})})})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Ue,{children:[(0,F.jsx)(We,{$bg:L.azureBg,$size:40,$icon:16,children:(0,F.jsx)(E,{})}),!T&&m?(0,F.jsx)(Rt,{"aria-label":`Article title`,value:x.title,onChange:e=>S({title:e.target.value})}):(0,F.jsx)(Ge,{children:x.title})]}),(0,F.jsx)(At,{children:!T&&m?(0,F.jsx)(zt,{"aria-label":`Article body`,value:x.body,onChange:e=>S({body:e.target.value})}):(0,F.jsx)(jt,{style:{whiteSpace:`pre-wrap`},children:x.body})}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(Ft,{type:`button`,onClick:w,children:T?`Archive`:`Delete`}),(0,F.jsxs)(Nt,{children:[!T&&(0,F.jsx)(It,{type:`button`,onClick:()=>h(e=>!e),children:m?`Done`:`Edit`}),(0,F.jsx)(Lt,{type:`button`,onClick:C,children:`Publish`})]})]})]})},c):(0,F.jsx)($t,{children:`All articles reviewed.`}),f&&(0,F.jsx)(Jt,{variant:f,removedLabel:T?`Article archived`:`Article deleted`,onDismiss:g},`${f}-${c}`)]})]})]}),(0,F.jsx)(W,{$singleRow:T,children:T?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Ke,{type:`button`,onClick:e,children:`Close`}),(0,F.jsxs)(qe,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,F.jsx)(Je,{children:`Edit in Knowledge admin`}),(0,F.jsx)(Ye,{children:`Edit`}),(0,F.jsx)(O,{})]}),(0,F.jsxs)(H,{type:`button`,onClick:e,children:[(0,F.jsx)(Je,{children:`Test your AI agent again`}),(0,F.jsx)(Ye,{children:`Test AI agent`})]})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,F.jsx)(O,{})]}),(0,F.jsx)(H,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var cn=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${L.blueBg};
  border-bottom: 1px solid ${L.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,ln=m.div`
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
`,un=v`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,dn=v`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,fn=40,pn=320,mn=90,hn=m.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${un} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${fn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,gn=m.div`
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
`,_n=m.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,vn=m.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${L.agentLabelFg};
`,yn=m.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${I.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.agentBubbleFg};
`,bn=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,xn=m.button`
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
  animation: ${dn} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>pn+e*mn}ms;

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
`,Sn=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Cn=m.div`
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
`,wn=m.button`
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
`,Tn=[`Do you accept used returns?`,`How do I start an exchange?`];function En({onClose:e}){return(0,F.jsx)(z,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(cn,{children:[(0,F.jsx)(B,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,F.jsx)(V,{children:`The more knowledge, the more it can answer.`})]}),(0,F.jsxs)(ln,{children:[(0,F.jsxs)(hn,{children:[(0,F.jsx)(gn,{"aria-hidden":`true`}),(0,F.jsxs)(_n,{children:[(0,F.jsx)(vn,{children:`AI agent`}),(0,F.jsx)(yn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(bn,{children:Tn.map((e,t)=>(0,F.jsx)(xn,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Sn,{children:[(0,F.jsx)(Cn,{children:`Ask AI agent a question`}),(0,F.jsx)(wn,{type:`button`,children:`Send`})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,F.jsx)(O,{})]}),(0,F.jsx)(H,{type:`button`,onClick:e,children:`Done`})]})]})})}var Dn=m.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,On=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,kn=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,An=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,jn=m.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${I.grey[100]};
  border-radius: 4px;
`,Mn=m.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Nn=m.div`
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
`,Pn=m.div`
  padding-left: 28px;
`;function Fn({onClose:e}){let[t,n]=(0,P.useState)(`gmail`),[r,i]=(0,P.useState)(!0);return(0,F.jsx)(z,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(Dn,{children:[(0,F.jsxs)(On,{children:[(0,F.jsx)(B,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,F.jsx)(V,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,F.jsxs)(kn,{children:[(0,F.jsx)(An,{children:`Choose your support email provider`}),(0,F.jsxs)(jn,{children:[(0,F.jsxs)(Mn,{children:[(0,F.jsx)(w,{children:(0,F.jsx)(T,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,F.jsx)(D,{children:`Gmail`})})}),t===`gmail`&&(0,F.jsx)(Pn,{children:(0,F.jsx)(w,{children:(0,F.jsx)(f,{checked:r,onChange:e=>i(e.target.checked),children:(0,F.jsx)(D,{children:`Create tickets from last 50 emails`})})})})]}),(0,F.jsx)(Nn,{children:(0,F.jsx)(`img`,{src:C,alt:``})})]}),(0,F.jsxs)(jn,{children:[(0,F.jsx)(Mn,{children:(0,F.jsx)(w,{children:(0,F.jsx)(T,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,F.jsx)(D,{children:`Microsoft Exchange`})})})}),(0,F.jsx)(Nn,{children:(0,F.jsx)(`img`,{src:ge,alt:``})})]}),(0,F.jsx)(jn,{children:(0,F.jsx)(Mn,{children:(0,F.jsx)(w,{children:(0,F.jsxs)(T,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,F.jsx)(D,{children:`Another email`}),(0,F.jsx)(d,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(Ze,{type:`button`,onClick:e,children:`Close`}),(0,F.jsx)(Qe,{type:`button`,onClick:e,children:`Next`})]})]})})}var In=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Ln=m.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Rn=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,zn=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Bn=m.input`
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
`,Vn=m.select`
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
`,Hn=m.button`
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
`,Un=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`;function Wn({onClose:e}){return(0,F.jsx)(z,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(In,{children:[(0,F.jsxs)(On,{children:[(0,F.jsx)(B,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,F.jsx)(V,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,F.jsxs)(Ln,{children:[(0,F.jsxs)(Rn,{children:[(0,F.jsx)(Un,{children:`Send an email invite`}),(0,F.jsx)(Bn,{type:`email`,"aria-label":`Send an email invite`})]}),(0,F.jsxs)(Rn,{children:[(0,F.jsxs)(zn,{children:[(0,F.jsx)(Un,{children:`Give them a role`}),(0,F.jsx)(l,{"aria-hidden":`true`,width:16,height:16})]}),(0,F.jsxs)(Vn,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,F.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,F.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,F.jsx)(Hn,{type:`button`,children:`+ Add`})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(Ze,{type:`button`,onClick:e,children:`Close`}),(0,F.jsx)(Qe,{type:`button`,onClick:e,children:`Invite`})]})]})})}var Gn={primary:`#191919`,desc:`#797979`},Kn=m.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,qn=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,Jn=m.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.titleFg};
`,Yn=m.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,Xn=m.button`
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
`,Zn=m.div`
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
`,Qn=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,$n=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${Gn.primary};
`,er=m.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Gn.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,tr=m.div`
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
`,nr=m.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,rr=m.button`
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
`,ir=m(rr)`
  border: none;
  background: transparent;
  color: ${L.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,ar=m(rr)`
  border: none;
  background: ${L.emphasisFg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`,or=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:n},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:ce},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:y},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:s},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:c}];function sr({onClose:e}){return(0,F.jsx)(z,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(Kn,{children:[(0,F.jsxs)(qn,{children:[(0,F.jsx)(Jn,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,F.jsx)(V,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,F.jsx)(Yn,{children:or.map(e=>(0,F.jsxs)(Xn,{type:`button`,children:[(0,F.jsx)(Zn,{children:e.icon===`file`?(0,F.jsx)(re,{"aria-hidden":`true`}):(0,F.jsx)(`img`,{src:e.img,alt:``})}),(0,F.jsxs)(Qn,{children:[(0,F.jsx)($n,{children:e.title}),(0,F.jsx)(er,{children:e.desc})]})]},e.id))})]}),(0,F.jsxs)(tr,{children:[(0,F.jsx)(ir,{type:`button`,onClick:e,children:`Cancel`}),(0,F.jsxs)(nr,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,F.jsx)(O,{})]}),(0,F.jsx)(ar,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var cr=544,lr=433,ur=433,dr=866,G=`cubic-bezier(0.16, 1, 0.3, 1)`,fr=1e3,pr=620,mr=v`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,hr=m.div`
  width: 100%;
  animation: ${mr} 0.32s ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,gr=m.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,_r=m.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?lr:0}px;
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
`,vr=m.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${lr}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,yr=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,br=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,xr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Sr=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Cr=m.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${L.subtleBorder};
  background: ${I.white};
`,wr=m.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Tr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Er=m.div`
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
`,Dr=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Or=m.div`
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
`,kr=m.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,Ar=m.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,jr=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Mr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Nr=m.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${L.titleFg};
`,Pr=m.span`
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
`,Fr=m.button`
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
`,Ir=m(cn)`
  gap: 4px;
`,Lr=v`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Rr=v`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,zr=m(hn)`
  animation: ${Lr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${fn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Br=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${Rr} 0.4s ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vr=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?ur:cr}px;
  transition: width 0.44s ${G};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Hr=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${L.blueBg};
  min-height: 560px;
`,Ur=m.div`
  padding: 40px 24px 0;
`,Wr=m.span`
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
`,Gr=m.div`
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
`,Kr=m(ln)`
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
`,qr=m(V)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${G}, transform 0.32s ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Jr=m.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Yr=m.div`
  overflow: hidden;
  min-height: 0;
`,Xr=m.div`
  flex: 1 1 auto;
  min-height: 12px;
`,Zr=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,Qr=m(xn)`
  animation-delay: ${({$index:e})=>e*mn}ms;
`,$r=200,ei=600,ti=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:_},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:g},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:oe}];function ni({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,P.useState)(!1),[s,c]=(0,P.useState)(`professional`),[l,u]=(0,P.useState)(!1),[d,f]=(0,P.useState)(!1),[p,m]=(0,P.useState)(!1),h=(0,P.useRef)(0);return(0,P.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,P.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),$r),window.setTimeout(()=>f(!0),ei)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,F.jsx)(z,{width:p?i??fr:a?dr:cr,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),pr),!0))};return p?(0,F.jsx)(hr,{ref:n,children:r?(0,F.jsx)(r,{}):(0,F.jsx)(te,{})}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(gr,{children:[(0,F.jsxs)(_r,{$open:a,"aria-hidden":!a,children:[(0,F.jsxs)(vr,{children:[(0,F.jsxs)(yr,{children:[(0,F.jsx)(B,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,F.jsx)(V,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,F.jsxs)(br,{children:[(0,F.jsx)(xr,{children:`Customize tone and voice`}),(0,F.jsxs)(Sr,{children:[(0,F.jsxs)(wr,{children:[(0,F.jsx)(Tr,{children:`AI agent name`}),(0,F.jsx)(Er,{children:`AI agent`})]}),(0,F.jsxs)(wr,{$gap:12,children:[(0,F.jsx)(Tr,{children:`Conversation style`}),(0,F.jsx)(Dr,{children:ti.map(e=>(0,F.jsxs)(Or,{children:[(0,F.jsx)(kr,{"aria-hidden":`true`,children:(0,F.jsx)(Ar,{src:e.img,alt:``})}),(0,F.jsxs)(jr,{children:[(0,F.jsx)(Mr,{children:e.title}),e.sub&&(0,F.jsx)(Nr,{children:e.sub})]}),s===e.id?(0,F.jsxs)(Pr,{children:[(0,F.jsx)(b,{"aria-hidden":`true`}),`Selected`]}):(0,F.jsx)(Fr,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,F.jsx)(Cr,{children:(0,F.jsx)(H,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,F.jsx)(Vr,{$expanded:a,children:a?(0,F.jsxs)(Hr,{children:[(0,F.jsx)(Ur,{children:(0,F.jsx)(Wr,{children:`Ask your AI agent questions`})}),(0,F.jsxs)(Gr,{children:[(0,F.jsxs)(zr,{children:[(0,F.jsx)(gn,{"aria-hidden":`true`}),(0,F.jsxs)(_n,{children:[(0,F.jsx)(vn,{children:`AI agent`}),(0,F.jsx)(yn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(Xr,{"aria-hidden":`true`}),(0,F.jsx)(Jr,{$open:d,children:(0,F.jsx)(Yr,{children:(0,F.jsxs)(Br,{children:[(0,F.jsx)(Zr,{children:Tn.map((e,t)=>(0,F.jsx)(Qr,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Sn,{children:[(0,F.jsx)(Cn,{children:`Ask AI agent a question`}),(0,F.jsx)(wn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Ir,{children:[(0,F.jsx)(B,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,F.jsx)(qr,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,F.jsxs)(Kr,{$compact:!d,children:[(0,F.jsxs)(zr,{children:[(0,F.jsx)(gn,{"aria-hidden":`true`}),(0,F.jsxs)(_n,{children:[(0,F.jsx)(vn,{children:`AI agent`}),(0,F.jsx)(yn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(Xr,{"aria-hidden":`true`}),(0,F.jsx)(Jr,{$open:d,children:(0,F.jsx)(Yr,{children:(0,F.jsxs)(Br,{children:[(0,F.jsx)(Zr,{children:Tn.map((e,t)=>(0,F.jsx)(Qr,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Sn,{children:[(0,F.jsx)(Cn,{children:`Ask AI agent a question`}),(0,F.jsx)(wn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,F.jsxs)(W,{children:[(0,F.jsx)(U,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,F.jsx)(H,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var ri=m.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;m.div`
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
`;var ii=m.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,ai=m.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;m.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,m.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,m.span`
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
`,m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`;var oi=m.button`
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
`,si=m.div`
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
`,ci=m.img`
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
`;function li({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,F.jsx)(z,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(ri,{children:[(0,F.jsxs)(si,{children:[(0,F.jsx)(B,{id:`v4-completion-title`,children:`You've seen what Zendesk can do`}),(0,F.jsx)(V,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,F.jsxs)(ii,{"aria-hidden":`true`,children:[(0,F.jsx)(ai,{}),(0,F.jsx)(ci,{src:o,alt:``})]})]}),(0,F.jsxs)(W,{style:{justifyContent:`flex-end`,gap:12,padding:`24px 48px 24px 40px`},children:[(0,F.jsx)(H,{type:`button`,onClick:e,children:`See plan options`}),(0,F.jsx)(oi,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var ui=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,di=m.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${L.emphasisFg};
`,fi=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,pi=m.div`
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
`,mi=m.div`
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
`,hi=m.div`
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
`,gi=m.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.emphasisFg};
`,_i=m.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,vi=m.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${L.emphasisFg};
`,yi=m.div`
  font-size: 12px;
  line-height: 16px;
  color: ${L.emphasisFg};
`,bi=m.button`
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
`,xi=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Si=m.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Ci=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,wi=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ti=m.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Ei=m.span`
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
`,Di=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,Oi=m.button`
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
`,ki=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Ai({onNotNow:e,onClose:t}){return(0,F.jsx)(z,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(ui,{children:[(0,F.jsx)(di,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,F.jsx)(fi,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,F.jsx)(pi,{children:ki.map(e=>(0,F.jsxs)(mi,{$recommended:e.recommended,children:[e.tag&&(0,F.jsx)(hi,{children:e.tag}),(0,F.jsx)(gi,{children:e.name}),(0,F.jsxs)(_i,{children:[(0,F.jsx)(vi,{children:e.price}),(0,F.jsxs)(yi,{children:[`per agent / month`,(0,F.jsx)(`br`,{}),`billed annually`]})]}),(0,F.jsx)(bi,{type:`button`,children:`Select plan`}),(0,F.jsx)(xi,{children:e.desc}),(0,F.jsx)(Si,{}),(0,F.jsx)(Ci,{children:e.featuresTitle}),(0,F.jsx)(wi,{children:e.features.map(e=>(0,F.jsxs)(Ti,{children:[e.ai&&(0,F.jsxs)(Ei,{children:[(0,F.jsx)(S,{}),`AI`]}),(0,F.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,F.jsxs)(Di,{children:[(0,F.jsx)(U,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,F.jsx)(Oi,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var K=se,q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},ji=K.white,Mi=K.white;K.white,K.white;var J=`cubic-bezier(0.16, 1, 0.3, 1)`,Ni=`cubic-bezier(0.33, 0, 0.2, 1)`,Y=360,Pi=720,Fi=1e3,Ii=216,Li=392,Ri=`100%`,zi=x`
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
`;v`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var Bi=v`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Vi=v`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Hi=560,Ui=v`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Wi=v`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Gi=v`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Ki=v`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,qi=v`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Ji=m.article`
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
`,Yi=m.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Xi=m.section`
  margin-bottom: 24px;
`,Zi=m.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Qi=m(t)`
  width: 18px;
  height: 18px;
  color: ${q.accent};
  flex-shrink: 0;
`,$i=m.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,ea=m.button`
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
`;function ta(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function na({children:e}){let t=ta();return(0,F.jsx)(ea,{type:`button`,onMouseMove:t,children:e})}var ra=m.span`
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
`;function ia({children:e,icon:t,...n}){let r=ta();return(0,F.jsxs)(ea,{type:`button`,onMouseMove:r,...n,children:[t&&(0,F.jsx)(ra,{children:(0,F.jsx)(t,{"aria-hidden":`true`})}),e]})}var aa=m.button`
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
`;function oa({children:e,icon:t,...n}){return(0,F.jsxs)(aa,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,F.jsx)(t,{"aria-hidden":`true`}),e]})}var sa=m.header`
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
`,ca=m.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
`,la=m.div`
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
`,ua=m(Me)`
  && {
    width: 300px;
    margin: 0;

    @media (max-width: 768px) {
      width: 100%;
    }
  }
`,da=m(A)`
  && {
    margin: 0;
    color: ${q.eyebrowFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,fa=m.div`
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
`,pa=m.div`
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
`,ma=m.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,ha=m.div`
  position: absolute;
  left: 0;
  width: ${Ri};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Mi:ji};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${Y}ms ${J},
    height ${Y}ms ${J};

  ${({$wiping:e})=>e&&u`
      animation: ${Bi} ${Pi}ms ${Ni} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,ga=m.li`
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
`,_a=m.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${Ii}px;
  height: ${Ii}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,va=m.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${Ii}px;
  height: ${Ii}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,ya=m.button`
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
`,ba=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${Vi} ${Y}ms ${J} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xa=m.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${Y}ms ${J};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Sa=m.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
`,Ca=m.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${Vi} ${Y}ms ${J} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,wa=m.span`
  display: inline-flex;
  transition: transform ${Y}ms ${J};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ta=m.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&u`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Ea=m.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Da=m.button`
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

  ${({$done:e})=>e&&u`
      animation: ${qi} 0.32s ${J} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Oa=m.button`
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
`,ka=m.button`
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
`,Aa=m(ka)`
  height: 40px;
  padding: 10px 16px;
  background: ${q.emphasis};
  color: ${K.white};
`,ja=m(ka)`
  background: transparent;
  color: ${q.emphasis};
`,Ma=m.button`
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
`,Na=m.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Pa=m.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
  white-space: nowrap;
`,Fa=m.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${q.eyebrowFg};
  white-space: nowrap;
`,Ia=v`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,La=v`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,Ra=m.div`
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
  animation: ${({$closing:e})=>e?u`
          ${La} 0.22s ease-in both
        `:u`
          ${Ia} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,za=m.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${q.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Ba=m.div`
  flex: 1 1 0;
  min-width: 0;
`,Va=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.successFg};
`,Ha=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,Ua=m.button`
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
`,Wa=3200,Ga=220;function Ka({onDismiss:e}){let[t,n]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Wa);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Ga);return()=>window.clearTimeout(n)},[t,e]),(0,F.jsxs)(Ra,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,F.jsx)(za,{"aria-hidden":`true`,children:(0,F.jsx)(p,{})}),(0,F.jsxs)(Ba,{children:[(0,F.jsx)(Va,{children:`Copied email to clipboard`}),(0,F.jsx)(Ha,{children:`Send an email to see how your support is shaping up`})]}),(0,F.jsx)(Ua,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,F.jsx)(N,{})})]})}var qa={primary:Aa,basic:ja};function Ja(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,F.jsx)(oa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,F.jsx)(ia,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,F.jsxs)(Ma,{type:`button`,onClick:e.onClick,...t,children:[(0,F.jsx)(we,{"aria-hidden":`true`}),(0,F.jsxs)(Na,{children:[(0,F.jsx)(Pa,{children:e.label}),(0,F.jsx)(Fa,{children:e.sublabel})]})]},e.label);let n=qa[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,F.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,F.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,F.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Ya(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,F.jsxs)(Za,{children:[t&&(0,F.jsxs)(Qa,{children:[(0,F.jsx)($a,{children:`For admins like you`}),Ja(t)]}),n&&(0,F.jsxs)(Qa,{children:[(0,F.jsx)($a,{children:`For your team`}),Ja(n)]})]})}var Xa=(0,P.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(0,F.jsxs)(Ea,{"data-accordion-chrome":!0,$open:t,children:[t?(0,F.jsx)(j,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,F.jsx)(ue,{tag:`h3`,style:{margin:0,color:q.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,F.jsx)(A,{style:{margin:0,color:q.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,F.jsxs)(ga,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,F.jsx)(va,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,F.jsxs)(Ta,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,F.jsx)(Da,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,F.jsx)(h,{"aria-hidden":`true`}):(0,F.jsx)(Ee,{"aria-hidden":`true`})}),p,(0,F.jsx)(Oa,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,F.jsx)(wa,{$open:t,"aria-hidden":`true`,children:(0,F.jsx)(M,{})})})]}),(0,F.jsx)(xa,{$open:t,children:(0,F.jsxs)(Sa,{children:[t&&s.length>0&&(0,F.jsx)(Ca,{children:c===`copilot-columns`?Ya(s):s.map(e=>Ja(e))}),t&&(0,F.jsx)(ba,{children:(0,F.jsx)(ya,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),Za=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Qa=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,$a=m.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,eo=m.aside`
  position: relative;
  flex: 0 0 ${Li}px;
  width: ${Li}px;
  min-width: ${Li}px;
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
`,to=m.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Hi}ms ${J}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,no=m.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,ro=m.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?u`${e} ${Y}ms ${J} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function io(e,t){return e&&t?q.green100:q.blue200}var ao=[`What can admin copilot do?`,`Help me get started`],oo=e=>`./${e}`,so={"ai-agent":oo(`animation-transparent.gif`),knowledge:oo(`animation-bubbles-knowledge-transparent.gif`),copilot:oo(`animation-tickets.gif`),ticket:oo(`animation-email-typing.gif`),team:oo(`animation-avatars.gif`),default:Oe},co={"ai-agent":`AI agent answering customer questions`,knowledge:`AI agent icon for knowledge and consistent answers`,copilot:`Agent drafting a ticket reply with AI assistance`,ticket:`Connect email and send a support message`,team:`Teammates joining the trial one by one`},lo=`support@joescoffee.zendesk.com`;function uo(e){return e?[{label:`Ask AI agent customer questions`,icon:De,variant:`primary`}]:[{label:`Create an AI agent`,icon:De,variant:`primary`}]}function fo(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function po(e,t=!1){return e.id===`ai-agent`?fo(t):e.description}var X=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:De,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Te,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:t,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:O,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:Se,variant:`primary`},{label:`Share support email`,sublabel:lo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:Ce,variant:`primary`}]}],mo=X.length;function ho(e){return e?X.findIndex(t=>t.id===e):-1}function go(e){return e===`knowledge`}function _o(e){return e===`copilot`}var Z=`idle`;function vo(e,t){return e&&t?t:Z}function yo(e){return e===Z?ke:so[e]||so.default}function bo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function xo({aiGlowOpen:e,openRowDone:t}){return e?(0,F.jsx)(_a,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:t?Ae:je,alt:``})}):null}function So({taskId:e,active:t,done:n}){let r=vo(t,e),i=(0,P.useRef)(r),a=(0,P.useRef)(!0),[o,s]=(0,P.useState)(!1),[c,l]=(0,P.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,P.useEffect)(()=>{s(!0)},[]),(0,P.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=ho(e===Z?null:e),n=ho(r===Z?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Z});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},Y);return()=>window.clearTimeout(s)},[r]);let u=io(t,n),d=c.incomingVisualKey??r,f=d===Z,p=go(d),m=_o(d),h=c.direction>0?Ui:Wi,g=c.direction>0?Gi:Ki;return(0,F.jsxs)(eo,{"aria-label":`Task preview`,children:[(0,F.jsx)(to,{$color:u,$animate:o}),(0,F.jsxs)(no,{children:[c.outgoingVisualKey&&(0,F.jsx)(ro,{$layered:!0,$idleVisual:c.outgoingVisualKey===Z,$copilotVisual:_o(c.outgoingVisualKey),$knowledgeVisual:go(c.outgoingVisualKey),$animation:g,src:yo(c.outgoingVisualKey),alt:``}),d&&(0,F.jsx)(ro,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:yo(d),alt:f?``:co[d]??``})]})]})}function Co(){let e=X[0];return(0,F.jsx)(ma,{children:(0,F.jsx)(Xa,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:po(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function wo({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,P.useRef)(e).current,a=r&&!i,[o,s]=(0,P.useState)(()=>r?null:X[0].id),[c,l]=(0,P.useState)({}),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(!1),g=(0,P.useRef)(c),_=(0,P.useRef)(0),v=(0,P.useRef)(null),[y,b]=(0,P.useState)(null),[x,ee]=(0,P.useState)(null),S=(0,P.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),C=(0,P.useCallback)(()=>{let e=v.current,{openRowGradient:t,aiGlowOpen:n}=bo(e,o);b(t),ee(n)},[o]);(0,P.useEffect)(()=>{g.current=c},[c]),(0,P.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,P.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),Pi);return()=>window.clearTimeout(e)},[u]),(0,P.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let w=o?S(o):!1,T=e=>{s(t=>t===e?null:e)},E=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=X.findIndex(t=>t.id===e),r=[...X.slice(n+1),...X.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},Fi)},D=X.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),O=D===mo,[te,k]=(0,P.useState)(!1),[ne,re]=(0,P.useState)(!1),[ie,ae]=(0,P.useState)(!1),A=(0,P.useRef)(!1);(0,P.useEffect)(()=>{O&&!A.current&&(A.current=!0,k(!0))},[O]);let oe=(0,P.useCallback)(()=>{k(!1),re(!0)},[]),se=(0,P.useCallback)(()=>{k(!1),ae(!0)},[]),ce=(0,P.useCallback)(()=>{re(!1),k(!0)},[]),le=(0,P.useCallback)(()=>{re(!1),ae(!0)},[]);(0,P.useLayoutEffect)(()=>{C();let e=v.current;if(!e)return;let t=o?e.querySelector(`[data-v7-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(C);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,C),()=>{n.disconnect(),window.removeEventListener(`resize`,C)}},[o,C,i,t,u,c]);let de=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(lo)}catch{let e=document.createElement(`textarea`);e.value=lo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),fe=(0,P.useCallback)(()=>h(!1),[]),M=(e,t=!1)=>(e.id===`ai-agent`?uo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:de}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),pe=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,F.jsx)(Xa,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:po(e,!1),actions:M(e,!1),actionsLayout:e.layout,onToggle:()=>T(e.id),onToggleDone:t=>E(e.id,t)},e.id);if(s&&i)return(0,F.jsx)(Xa,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:po(e,!0),actions:M(e,!0),actionsLayout:e.layout,onToggle:()=>T(e.id),onToggleDone:t=>E(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?S(`ai-agent`):!!c[e.id];return(0,F.jsx)(Xa,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:po(e,d),actions:M(e,d),actionsLayout:e.layout,onToggle:()=>T(e.id),onToggleDone:t=>E(e.id,t)},e.id)},me=a&&o===`ai-agent`,he=me?`ai-agent`:o,ge=me||!a&&!!o,N=me?!1:he?S(he):!1;return ie?(0,F.jsx)(rs,{}):(0,F.jsxs)(Ji,{"aria-labelledby":`launchpad-heading`,children:[(0,F.jsx)(zi,{}),(0,F.jsx)(Oo,{}),(0,F.jsx)(ko,{}),(0,F.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,F.jsxs)(sa,{children:[(0,F.jsxs)(ca,{children:[(0,F.jsx)(j,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:q.emphasis},children:`Set up your trial essentials`}),(0,F.jsx)(ue,{style:{margin:0,color:q.eyebrowFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.`})]}),(0,F.jsxs)(la,{children:[(0,F.jsxs)(da,{children:[D,` of `,mo,` completed`]}),(0,F.jsx)(ua,{size:`large`,color:q.successFg,value:D/mo*100,"aria-label":`Trial essentials completed`})]})]}),(0,F.jsxs)(fa,{children:[(0,F.jsxs)(pa,{ref:v,children:[(0,F.jsx)(xo,{aiGlowOpen:x,openRowDone:w}),y&&u===o&&(0,F.jsx)(ha,{$top:y.top,$height:y.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,F.jsx)(ma,{"data-v7-accordion":!0,children:X.map(e=>pe(e))})]}),(0,F.jsx)(So,{taskId:he,active:ge,done:N})]})]}),f===`articles`&&(0,F.jsx)(sn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,F.jsx)(sr,{onClose:()=>p(null)}),f===`ask-agent`&&(0,F.jsx)(En,{onClose:()=>p(null)}),f===`connect-email`&&(0,F.jsx)(Fn,{onClose:()=>p(null)}),f===`invite-team`&&(0,F.jsx)(Wn,{onClose:()=>p(null)}),te&&!ne&&(0,F.jsx)(li,{onSeePlans:oe,onKeepExploring:se,onClose:()=>k(!1)}),ne&&(0,F.jsx)(Ai,{onNotNow:le,onClose:ce}),m&&(0,Ne.createPortal)((0,F.jsx)(Ka,{onDismiss:fe}),document.body)]})}var To=()=>Object.fromEntries(X.map(e=>[e.id,!0]));function Eo(){let[e,t]=(0,P.useState)(null),[n,r]=(0,P.useState)(To),[i,a]=(0,P.useState)(null),[o,s]=(0,P.useState)(null),[c,l]=(0,P.useState)(!1),u=(0,P.useRef)(null),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(null),h=(0,P.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=bo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,P.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Pi);return()=>window.clearTimeout(e)},[i]),(0,P.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(lo)}catch{let e=document.createElement(`textarea`);e.value=lo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,P.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?uo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(zi,{}),(0,F.jsxs)(fa,{children:[(0,F.jsxs)(pa,{ref:u,children:[(0,F.jsx)(xo,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,F.jsx)(ha,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,F.jsx)(ma,{"data-v7-accordion":!0,children:X.map(t=>{let r=!!n[t.id];return(0,F.jsx)(Xa,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:po(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,F.jsx)(So,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,F.jsx)(sn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,F.jsx)(sr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,F.jsx)(En,{onClose:()=>s(null)}),o===`connect-email`&&(0,F.jsx)(Fn,{onClose:()=>s(null)}),o===`invite-team`&&(0,F.jsx)(Wn,{onClose:()=>s(null)}),c&&(0,Ne.createPortal)((0,F.jsx)(Ka,{onDismiss:b}),document.body)]})}var Do=Ji;function Oo(){return(0,F.jsxs)(Yi,{children:[(0,F.jsx)(A,{style:{margin:0,color:q.eyebrowFg},children:`Launchpad`}),(0,F.jsx)(ie,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:q.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function ko(){return(0,F.jsxs)(Xi,{children:[(0,F.jsxs)(Zi,{children:[(0,F.jsx)(j,{tag:`h2`,style:{margin:0,color:q.defaultFg},children:`Get help from admin copilot`}),(0,F.jsx)(Qi,{"aria-hidden":`true`})]}),(0,F.jsx)($i,{children:ao.map(e=>(0,F.jsx)(`li`,{children:(0,F.jsx)(na,{children:e})},e))})]})}var Ao=se,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},jo=1800,Mo=110,No=`cubic-bezier(0.16, 1, 0.3, 1)`,Po=392,Fo=v`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Io=m.section`
  animation: ${Fo} 0.55s ${No} both;
  animation-delay: ${({$index:e=0})=>e*Mo}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Lo=m.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,Ro=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,zo=m.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${Ao.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,Bo=m.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Vo=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ho=m.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,Uo=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Wo=m.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,Go=m.button`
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
`,Ko=m.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${Ao.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,qo=m.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${Ao.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,Jo=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Yo=m.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Xo=m(A)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Zo=m.button`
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
  color: ${Ao.grey[600]};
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
`,Qo=m.div`
  flex: 0 0 ${Po}px;
  width: ${Po}px;
  min-width: ${Po}px;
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
`,$o=[`{More stuff}`,`Trial essentials`];$o[0];var es=$o[1],ts=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function ns(){let[e,t]=(0,P.useState)($o[0]);return(0,F.jsxs)(Do,{"aria-label":`Launchpad`,children:[(0,F.jsx)(Io,{$index:0,children:(0,F.jsx)(Oo,{})}),(0,F.jsxs)(Lo,{children:[(0,F.jsx)(Io,{$index:1,children:(0,F.jsx)(ko,{})}),(0,F.jsx)(Io,{$index:2,children:(0,F.jsxs)(Ro,{children:[(0,F.jsx)(j,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,F.jsxs)(zo,{children:[(0,F.jsx)(Bo,{children:(0,F.jsx)(de,{"aria-hidden":`true`})}),(0,F.jsxs)(Vo,{children:[(0,F.jsx)(ue,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,F.jsx)(ue,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,F.jsx)(Io,{$index:3,children:(0,F.jsxs)(Ro,{children:[(0,F.jsx)(Ho,{children:(0,F.jsxs)(Uo,{children:[(0,F.jsx)(j,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,F.jsx)(A,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,F.jsx)(Wo,{role:`tablist`,children:$o.map(n=>(0,F.jsx)(Go,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===es?(0,F.jsx)(Eo,{}):(0,F.jsxs)(Ko,{children:[(0,F.jsx)(qo,{children:ts.map(e=>(0,F.jsxs)(Jo,{children:[(0,F.jsxs)(Yo,{children:[(0,F.jsx)(ue,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,F.jsx)(Xo,{children:e.subtitle})]}),(0,F.jsx)(Zo,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,F.jsx)(M,{"aria-hidden":`true`})})]},e.id))}),(0,F.jsx)(Qo,{"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:Oe,alt:``})})]})]})})]})]})}function rs(){let[e,t]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),jo);return()=>window.clearTimeout(e)},[]),e?(0,F.jsx)(ns,{}):(0,F.jsx)(fe,{})}var is=se,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},as=[()=>`Setting up support channels for your customers`,e=>`Finding the best content from ${e}`,()=>`Creating views and ticket fields related to your business`,()=>`Configuring your AI agent`],os={normal:{initialDelay:250,revealStagger:1100,spin:850},reduced:{initialDelay:20,revealStagger:70,spin:90}};function ss(e){let t=e.trim();if(!t)return`your website`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./,``)||t}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./,``).replace(/\/.*$/,``)}}var cs=v`
  from { opacity: 0; }
  to { opacity: 1; }
`,ls=v`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,us=m.div`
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
  animation: ${cs} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ds=m.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${is.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${ls} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fs=m.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,ps=m.div`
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
`;m.span`
  display: inline-flex;
  color: ${$.logoFg};

  svg {
    width: 30px;
    height: 30px;
  }
`;var ms=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,hs=m.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,gs=m.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,_s=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,vs=m.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,ys=m.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${is.white};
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
`,bs=m.button`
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
`,xs=m.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,Ss=m.button`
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
`,Cs=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${is.white};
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
`,ws=m.div`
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
`,Ts=m.div`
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
`,Es=m(Ts)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,Ds=m.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,Os=m.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${is.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${ls} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ks=m.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${is.black};
`,As=m.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,js=v`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ms=m.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${js} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ns=m.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,Ps=v`
  to { transform: rotate(360deg); }
`,Fs=m.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${$.spinnerTrack};
  border-top-color: ${$.successFg};
  animation: ${Ps} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Is=m.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,Ls=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};
`;function Rs({domain:e,onComplete:t}){let n=as.map(t=>t(e)),[r,i]=(0,P.useState)(()=>n.map(()=>`hidden`)),a=(0,P.useRef)(t);return(0,P.useEffect)(()=>{a.current=t}),(0,P.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:t,revealStagger:r,spin:o}=e?os.reduced:os.normal;i(n.map(()=>`hidden`));let s=[];n.forEach((e,n)=>{let a=t+n*r;s.push(setTimeout(()=>{i(e=>{let t=[...e];return t[n]=`loading`,t})},a)),s.push(setTimeout(()=>{i(e=>{let t=[...e];return t[n]=`done`,t})},a+o))});let c=e?150:700,l=t+(n.length-1)*r+o+c;return s.push(setTimeout(()=>{a.current?.()},l)),()=>s.forEach(clearTimeout)},[e]),(0,F.jsxs)(Os,{role:`dialog`,"aria-labelledby":`trial-loading-title`,"aria-busy":`true`,children:[(0,F.jsx)(ks,{id:`trial-loading-title`,children:`Setting up your Zendesk trial`}),(0,F.jsx)(As,{children:n.map((e,t)=>r[t]===`hidden`?null:(0,F.jsxs)(Ms,{children:[(0,F.jsx)(Ns,{"aria-hidden":`true`,children:r[t]===`done`?(0,F.jsx)(Is,{children:(0,F.jsx)(be,{})}):(0,F.jsx)(Fs,{})}),(0,F.jsx)(Ls,{children:e})]},e))})]})}function zs({onComplete:e,onSkip:t}){let[n,r]=(0,P.useState)(`joescoffee.com`),[i,a]=(0,P.useState)(`welcome`),o=()=>{n.trim()&&a(`loading`)};return i===`loading`?(0,Ne.createPortal)((0,F.jsx)(us,{children:(0,F.jsx)(Rs,{domain:ss(n),onComplete:e})}),document.body):(0,Ne.createPortal)((0,F.jsx)(us,{children:(0,F.jsxs)(ds,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,F.jsxs)(fs,{children:[(0,F.jsxs)(ps,{children:[(0,F.jsxs)(ms,{children:[(0,F.jsx)(hs,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,F.jsx)(Es,{children:(0,F.jsx)(Ds,{src:xe,alt:`Two people smiling while looking at a phone together`})}),(0,F.jsx)(gs,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,F.jsxs)(_s,{children:[(0,F.jsx)(vs,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,F.jsx)(ys,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),o())},autoFocus:!0}),(0,F.jsx)(bs,{type:`button`,children:`Add content manually`})]})]}),(0,F.jsxs)(xs,{children:[(0,F.jsx)(Ss,{type:`button`,onClick:t,children:`Skip`}),(0,F.jsx)(Cs,{type:`button`,onClick:o,children:`Next`})]})]}),(0,F.jsx)(ws,{children:(0,F.jsx)(Ts,{children:(0,F.jsx)(Ds,{src:xe,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Bs={...r,borderRadii:{...r.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Vs(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Hs=x`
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
`,Us=m.a`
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
`,Ws=m.div`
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
`,Gs=m.header`
  flex-shrink: 0;
  max-width: 100%;
`,Ks=m.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,qs=m.nav`
  display: flex;
  flex-shrink: 0;
`,Js=m.main`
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
`;function Ys(){let[e,t]=(0,P.useState)(0),[n,r]=(0,P.useState)(`admin-center`),[i,a]=(0,P.useState)(!1),[o,s]=(0,P.useState)(`welcome`),[c,l]=(0,P.useState)(0),[u,d]=(0,P.useState)(!1),[f,p]=(0,P.useState)(0),[m,h]=(0,P.useState)(null),[g,_]=(0,P.useState)(!0),[v,y]=(0,P.useState)(!1),b=(0,P.useRef)(null),x=(0,P.useRef)(null),ee=e=>{r(e),t(0),a(!1)},S=e=>{d(!1),h(null),_(!0),y(!1),s(e),l(e=>e+1)},C=()=>{d(!1),s(`launchpad`),l(e=>e+1)},w=()=>{s(`launchpad`),d(!0)},T=()=>{d(!1)},E=()=>{p(e=>e+1),_(!1),y(!0)};(0,P.useLayoutEffect)(()=>{if(!v)return;y(!1);let e=b.current,t=x.current;if(!e||!t||Vs()){d(!1),_(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();h({source:n,target:r}),d(!1)},[v]);let D=(0,P.useCallback)(()=>{h(null),_(!0)},[]);return(0,F.jsxs)(ve,{theme:Bs,children:[(0,F.jsx)(Hs,{}),(0,F.jsxs)(Ws,{children:[(0,F.jsx)(Us,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,F.jsx)(Gs,{children:(0,F.jsx)(ne,{currentProduct:n,onProductChange:ee})}),(0,F.jsxs)(Ks,{children:[(0,F.jsxs)(qs,{"aria-label":`Admin Center`,children:[(0,F.jsx)(k,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,F.jsx)(le,{}),n===`ai-agents`&&i&&(0,F.jsx)(he,{})]}),(0,F.jsx)(Js,{id:`launchpad-main`,tabIndex:-1,children:(()=>{switch(o){case`welcome`:return(0,F.jsx)(zs,{onComplete:w,onSkip:C},c);case`post-trial`:return(0,F.jsx)(rs,{},c);default:return(0,F.jsx)(wo,{dropInKey:f,topSectionReady:g,firstSlotRef:x,welcomeActive:u},c)}})()})]}),(0,F.jsx)(ye,{current:o,onSelect:S}),u&&(0,F.jsx)(ni,{onClose:T,onComplete:E,cardRef:b,doneCard:Co,doneWidth:732}),m&&(0,F.jsx)(pe,{source:m.source,target:m.target,onDone:D,children:(0,F.jsx)(Co,{})})]})]})}(0,Pe.createRoot)(document.getElementById(`root`)).render((0,F.jsx)(P.StrictMode,{children:(0,F.jsx)(Ys,{})}));