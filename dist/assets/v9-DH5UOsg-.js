import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,A as n,At as r,B as i,Bt as a,C as o,D as s,E as c,F as l,Ft as u,G as d,H as f,I as p,It as m,L as h,M as g,N as _,Nt as v,O as y,P as b,Pt as x,Q as ee,R as S,S as C,T as w,U as T,V as E,Vt as D,W as O,Z as te,a as ne,c as k,ct as re,d as A,dt as ie,et as ae,f as oe,ft as se,gt as ce,ht as le,j as ue,jt as de,k as fe,l as pe,lt as me,mt as he,o as ge,pt as _e,r as ve,rt as ye,s as be,t as xe,tt as Se,u as Ce,ut as we,w as Te,z as j,zt as Ee}from"./LaunchpadMainContent-BKNojq0D.js";import{t as De}from"./ThemeProvider-FAVmpcBb.js";import{t as Oe}from"./trial-welcome-hero-BCnuSsLZ.js";import{a as ke,i as Ae,n as je,o as Me,r as Ne,s as Pe,t as Fe}from"./v2-launchpad-illustration-B9im1KaH.js";import{t as Ie}from"./v5-idle-visual-DkYGowGR.js";import{n as Le,t as Re}from"./v6-ai-glow-open-BvWGDslq.js";import{t as ze}from"./zendesk-stroke-CFjR3JRq.js";import{n as Be,r as Ve,t as He}from"./sparkle-stroke-C3RJelks.js";var Ue=Ee(),M=e(D(),1),We=e(a(),1),N=ce(),P=de,F={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Ge=v`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Ke=v`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,qe=v`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Je=v`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Ye=v`
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Xe=m.div`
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
  animation: ${({$closing:e,$instant:t,$slowEnter:n})=>e?u`
          ${Ke} 0.24s ease-in both
        `:t?`none`:n?u`
              ${Ge} 0.7s ease-out both
            `:u`
              ${Ge} 0.24s ease-out both
            `};

  @media (max-width: 768px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ze=m.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${P.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e,$slowEnter:t})=>e?u`
          ${Je} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:t?u`
            ${Ye} 0.85s cubic-bezier(0.22, 1, 0.36, 1) both
          `:u`
            ${qe} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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

  ${({$fill:e})=>e&&u`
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
`,I=m.button`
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
  color: ${P.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,Qe=240;function L({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1,slowEnter:o=!1,fill:s=!1}){let[c,l]=(0,M.useState)(!1),u=e=>{let r=e===`complete`;l(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Qe),!0))};return(0,M.useEffect)(()=>{let e=e=>{e.key===`Escape`&&u()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,We.createPortal)((0,N.jsx)(Xe,{$closing:c,$instant:a,$slowEnter:o,onMouseDown:u,children:(0,N.jsx)(Ze,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:c,$slowEnter:o,$fill:s,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(u):r})}),document.body)}var R=m.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${F.titleFg};
`,z=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,$e=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${F.headerBg};
  border-bottom: 1px solid ${F.cardBorder};
`,et=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||F.azureBg};
  color: ${P.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,tt=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,nt=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||F.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||F.emphasisFg};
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
`,rt=m.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${F.primaryFg};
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
`,B=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: ${({$singleRow:e})=>e?`nowrap`:`wrap`};
  gap: ${({$singleRow:e})=>e?`8px`:`12px`};
  padding: 20px;
  background: ${P.white};
  border-top: 1px solid ${F.subtleBorder};
  flex-shrink: 0;

  @media (max-width: 640px) {
    ${({$singleRow:e})=>e&&u`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,it=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${F.emphasisFg};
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
`,at=m.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,ot=m.span`
  @media (max-width: 640px) {
    display: none;
  }
`,st=m.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,ct=m.button`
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
`,lt=m(ct)`
  border: none;
  background: transparent;
  color: ${F.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,ut=m(ct)`
  border: none;
  background: ${F.emphasisFg};
  color: ${P.white};

  &:hover {
    opacity: 0.9;
  }
`;m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${F.purpleBg};
  overflow-y: auto;
`,m.div`
  display: flex;
  flex-direction: column;
  background: ${P.white};
  border: 1px solid ${F.cardBorder};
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
`;var dt=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${P.grey[900]};
`,ft=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,pt=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${F.cardBorder};
  border-radius: 4px;
  background: ${P.white};
`,mt=m.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,ht=m(h)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${F.successGreen};
`,gt=m.button`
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
  color: ${P.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,_t=m.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${F.primaryFg};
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
`,vt=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function yt(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(dt,{children:`Start URLs`}),vt.map((e,t)=>(0,N.jsxs)(ft,{children:[(0,N.jsxs)(pt,{children:[(0,N.jsx)(mt,{children:e}),(0,N.jsx)(ht,{"aria-label":`Valid`})]}),(0,N.jsx)(gt,{type:`button`,"aria-label":`Remove URL`,children:(0,N.jsx)(j,{})})]},t)),(0,N.jsxs)(_t,{type:`button`,children:[(0,N.jsx)(S,{}),`Add URL`]})]})}var bt=m.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,xt=m.div`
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
`,St=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${F.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,Ct=m.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${F.accentEmphasis};
  color: ${P.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,wt=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Tt=m.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: ${({$wide:e})=>e?`none`:`370px`};
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${F.primaryFg}`:`1px solid ${F.subtleBorder}`};
  border-radius: ${({$selected:e,$accordion:t})=>e&&t?`8px 8px 0 0`:`8px`};
  border-bottom-width: ${({$selected:e,$accordion:t})=>e&&t?`0`:void 0};
  background: ${P.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,Et=m.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 8px;
  color: ${F.bodyFg};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  transition: transform 0.16s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,Dt=m.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,Ot=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,kt=m.div`
  display: flex;
  flex-direction: column;
`,At=m.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${F.primaryFg};
  border-top: 1px solid ${F.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${P.white};
  overflow: hidden;
`,jt=m.div`
  box-sizing: border-box;
  max-height: ${({$height:e})=>e?`none`:`220px`};
  height: ${({$height:e})=>e?`${e}px`:`auto`};
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,Mt=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Nt=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Pt=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Ft=m.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,It=m.span`
  font-size: 12px;
  line-height: 16px;
  color: ${F.statusFg};
`,Lt=m.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${P.white};
  border: 1px solid ${F.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,Rt=m.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,zt=m.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?F.titleFg:F.bodyFg};
`;m.div`
  height: 20px;
`;var Bt=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${F.headerBg};
  border-top: 1px solid ${F.subtleBorder};
`,Vt=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ht=m.button`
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
`,Ut=m(Ht)`
  border: 1px solid ${F.dangerFg};
  background: transparent;
  color: ${F.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,Wt=m(Ht)`
  border: none;
  background: transparent;
  color: ${F.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Gt=m(Ht)`
  border: none;
  background: ${F.successBg};
  color: ${P.white};

  &:hover {
    opacity: 0.9;
  }
`,Kt=m.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${F.inputFocusBorder};
  border-radius: 8px;
  background: ${P.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,qt=m.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${F.inputFocusBorder};
  border-radius: 8px;
  background: ${P.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Jt=v`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,Yt=v`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,Xt=m.div`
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
  border: 1px solid ${F.cardBorder};
  border-radius: 16px;
  background: ${P.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?u`
          ${Yt} 0.22s ease-in both
        `:u`
          ${Jt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Zt=m.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?F.successBg:P.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Qt=m.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?F.successBg:F.emphasisFg};
`,$t=m.button`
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
  color: ${P.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,en=3200,tn=220;function nn({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,M.useState)(!1),a=e===`published`;return(0,M.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),en);return()=>window.clearTimeout(e)},[]),(0,M.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,tn);return()=>window.clearTimeout(e)},[r,t]),(0,N.jsxs)(Xt,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,N.jsx)(Zt,{$published:a,children:a?(0,N.jsx)(p,{}):(0,N.jsx)(l,{})}),(0,N.jsx)(Qt,{$published:a,children:a?`Article published`:n}),(0,N.jsx)($t,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,N.jsx)(j,{})})]})}var rn=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,an=v`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,on=v`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,sn=m.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?u`
          ${on} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:u`
          ${an} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cn=m.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${F.bodyFg};
  text-align: center;
`,ln=[{id:`a1`,title:`When can I visit in person?`,body:rn,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],un={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function dn(e,t){let n=ln.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...un,published:!0}:{...un},...n]:n}function fn(e,t){return t===`knowledge`?`a1`:e?un.id:`a1`}function pn(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function mn(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function hn({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let a=(0,M.useRef)(dn(n,r)),[o,s]=(0,M.useState)(a.current),[c,l]=(0,M.useState)(fn(n,r)),[u,d]=(0,M.useState)(`next`),[f,p]=(0,M.useState)(null),[m,h]=(0,M.useState)(!1),[g,_]=(0,M.useState)(null),[v,y]=(0,M.useState)(0),b=(0,M.useRef)(null),x=(0,M.useRef)(null),ee=(0,M.useRef)(null),S=(0,M.useCallback)(()=>p(null),[]),C=(0,M.useRef)(!1),w=(0,M.useRef)(null),T=(0,M.useRef)(null);(0,M.useEffect)(()=>{if(C.current||!(o.length===0||o.every(e=>e.published)))return;C.current=!0,w.current={published:o.filter(e=>e.published).length,deleted:a.current.length-o.length};let e=window.setTimeout(()=>T.current?.(`complete`),900);return()=>window.clearTimeout(e)},[o]);let E=o.findIndex(e=>e.id===c),D=o[E]||o[0],O=e=>{let t=o.findIndex(t=>t.id===e);t===-1||e===c||(d(t>E?`next`:`prev`),h(!1),l(e))},ne=e=>s(t=>t.map(t=>t.id===c?{...t,...e}:t)),k=()=>{s(e=>e.map(e=>e.id===c?{...e,published:!0}:e)),p(`published`);let e=[...o.slice(E+1),...o.slice(0,E)].find(e=>e.id!==c&&!e.published);if(e){let t=o.findIndex(t=>t.id===e.id);d(t>E?`next`:`prev`),h(!1),l(e.id)}},re=()=>{if(D?.type===`crawler`)return;p(`deleted`),h(!1);let e=o[E+1]||o[E-1]||null;d(o[E+1]?`next`:`prev`),s(e=>e.filter(e=>e.id!==c)),e&&l(e.id)},A=r===`knowledge`;(0,M.useEffect)(()=>{if(!A)return;let e=b.current;if(!e)return;let t=e.clientHeight,n=new ResizeObserver(()=>{let n=e.clientHeight;Math.abs(n-t)<1||(t=n,y(e=>e+1))});return n.observe(e),()=>n.disconnect()},[A]),(0,M.useLayoutEffect)(()=>{if(!A)return;let e=b.current;if(!e)return;let t=[...e.querySelectorAll(`[data-accordion-item]`)],n=t.findIndex(e=>e.dataset.articleId===c),r=t[n],i=r?.querySelector(`[data-article-body]`);if(!r||!i||n<0)return;let a=n>0?t[n-1]:null,o=n<t.length-1?t[n+1]:null,s=e.querySelector(`[data-accordion-list]`),l=s&&parseFloat(getComputedStyle(s).rowGap)||0,u=e.closest(`[role="dialog"]`)?.querySelector(`[aria-label="Close"]`),d=e.getBoundingClientRect().top,f=u?Math.max(16,Math.round(u.getBoundingClientRect().bottom-d+8)):16,p=r.getBoundingClientRect().height-i.getBoundingClientRect().height,m=a?a.getBoundingClientRect().height:0,h=o?o.getBoundingClientRect().height:0,g;if(a){let t=l+(o?l:0);g=e.clientHeight-f-16-m-h-t-p}else{let t=r.getBoundingClientRect().top-d+e.scrollTop,n=o?l:0;g=e.clientHeight-16-t-h-n-p}let v=Math.max(120,Math.round(g));i.style.height=`${v}px`,i.style.maxHeight=`none`,_(e=>e===v?e:v);let y=x.current!==null&&x.current!==c;y&&(ee.current=null),x.current=c;let S=0;if(a){let t=a.getBoundingClientRect().top-e.getBoundingClientRect().top;S=Math.max(0,Math.round(e.scrollTop+t-f))}if(Math.abs(e.scrollTop-S)<2||!y&&ee.current===S)return;ee.current=S;let C=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:S,behavior:y&&!C?`smooth`:`auto`})},[A,c,v]);let ie=A?i:ae,oe=A?o.filter(e=>e.type!==`crawler`):o,se=(e,{accordion:t=!1}={})=>(0,N.jsxs)(Tt,{type:`button`,$selected:e.id===c,$compactGap:A,$wide:t,$accordion:t,"aria-expanded":t?e.id===c:void 0,onClick:()=>O(e.id),children:[(0,N.jsx)(et,{$bg:e.type===`crawler`?F.azureBg:F.greyIconBg,children:e.type===`crawler`?(0,N.jsx)(Se,{}):(0,N.jsx)(ie,{})}),(0,N.jsxs)(Mt,{children:[(0,N.jsx)(Nt,{children:e.title}),(0,N.jsxs)(Pt,{children:[(0,N.jsx)(Ft,{$published:mn(e,r)}),(0,N.jsx)(It,{children:pn(e,r)})]})]}),t&&(0,N.jsx)(Et,{$open:e.id===c,"aria-hidden":`true`,children:(0,N.jsx)(ye,{})})]},e.id);return(0,N.jsx)(L,{width:A?640:1024,fill:A,onClose:e,onComplete:()=>t?.(w.current),labelledBy:`review-articles-title`,children:e=>(T.current=e,(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),A?(0,N.jsxs)(Dt,{ref:b,children:[(0,N.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,N.jsx)(R,{id:`review-articles-title`,children:`Review knowledge`}),(0,N.jsx)(z,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,N.jsx)(Ot,{"data-accordion-list":!0,children:oe.map(e=>{let t=e.id===c;return(0,N.jsxs)(kt,{"data-accordion-item":!0,"data-article-id":e.id,children:[se(e,{accordion:!0}),t&&(0,N.jsxs)(At,{children:[(0,N.jsx)(jt,{"data-article-body":!0,$height:g,children:e.type===`crawler`?(0,N.jsx)(yt,{}):(0,N.jsx)(zt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,N.jsxs)(Bt,{children:[(0,N.jsx)(Ut,{type:`button`,onClick:re,children:`Archive`}),(0,N.jsx)(Vt,{children:(0,N.jsx)(Gt,{type:`button`,onClick:k,children:`Publish`})})]}),f&&(0,N.jsx)(nn,{variant:f,removedLabel:`Article archived`,onDismiss:S},`${f}-${c}`)]})]},e.id)})})]}):(0,N.jsxs)(bt,{children:[(0,N.jsxs)(xt,{children:[(0,N.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,N.jsx)(R,{id:`review-articles-title`,children:A?`Review knowledge`:`Review articles`}),(0,N.jsx)(z,{children:A?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,N.jsx)(wt,{children:o.map(e=>se(e))})]}),(0,N.jsxs)(St,{children:[(0,N.jsx)(Ct,{children:D?.type===`crawler`?`Crawler content`:`Article content`}),(0,N.jsxs)(Lt,{children:[D?(0,N.jsx)(sn,{$direction:u,children:D.type===`crawler`?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)($e,{children:[(0,N.jsx)(et,{$bg:F.azureBg,$size:40,$icon:16,children:(0,N.jsx)(Se,{})}),(0,N.jsx)(tt,{children:D.title})]}),(0,N.jsx)(Rt,{children:(0,N.jsx)(yt,{})}),(0,N.jsx)(Bt,{children:(0,N.jsx)(Vt,{style:{marginLeft:`auto`},children:(0,N.jsx)(Gt,{type:`button`,onClick:k,children:`Done`})})})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)($e,{children:[(0,N.jsx)(et,{$bg:F.azureBg,$size:40,$icon:16,children:(0,N.jsx)(ie,{})}),!A&&m?(0,N.jsx)(Kt,{"aria-label":`Article title`,value:D.title,onChange:e=>ne({title:e.target.value})}):(0,N.jsx)(tt,{children:D.title})]}),(0,N.jsx)(Rt,{children:!A&&m?(0,N.jsx)(qt,{"aria-label":`Article body`,value:D.body,onChange:e=>ne({body:e.target.value})}):(0,N.jsx)(zt,{style:{whiteSpace:`pre-wrap`},children:D.body})}),(0,N.jsxs)(Bt,{children:[(0,N.jsx)(Ut,{type:`button`,onClick:re,children:A?`Archive`:`Delete`}),(0,N.jsxs)(Vt,{children:[!A&&(0,N.jsx)(Wt,{type:`button`,onClick:()=>h(e=>!e),children:m?`Done`:`Edit`}),(0,N.jsx)(Gt,{type:`button`,onClick:k,children:`Publish`})]})]})]})},c):(0,N.jsx)(cn,{children:`All articles reviewed.`}),f&&(0,N.jsx)(nn,{variant:f,removedLabel:A?`Article archived`:`Article deleted`,onDismiss:S},`${f}-${c}`)]})]})]}),(0,N.jsx)(B,{$singleRow:A,children:A?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(it,{type:`button`,onClick:e,children:`Close`}),(0,N.jsxs)(at,{children:[(0,N.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,N.jsx)(ot,{children:`Edit in Knowledge admin`}),(0,N.jsx)(st,{children:`Edit`}),(0,N.jsx)(te,{})]}),(0,N.jsxs)(nt,{type:`button`,onClick:e,children:[(0,N.jsx)(ot,{children:`Test your AI agent again`}),(0,N.jsx)(st,{children:`Test AI agent`})]})]})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,N.jsx)(te,{})]}),(0,N.jsx)(nt,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var gn=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${F.blueBg};
  border-bottom: 1px solid ${F.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,_n=m.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${F.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,vn=v`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,yn=v`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,bn=40,xn=320,Sn=90,Cn=m.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${vn} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${bn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,wn=m.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${F.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${P.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,Tn=m.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,En=m.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${F.agentLabelFg};
`,Dn=m.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${P.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.agentBubbleFg};
`,On=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,kn=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${F.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${F.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${yn} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>xn+e*Sn}ms;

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
`,An=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,jn=m.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 2px solid ${F.inputFocusBorder};
  border-radius: 30px;
  background: ${P.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.inputPlaceholderFg};
`,Mn=m.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${F.emphasisFg};
  color: ${P.white};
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
`,Nn=[`Do you accept used returns?`,`How do I start an exchange?`],Pn=`Hi Maya — thanks for reaching out. I checked order #1842 and your two bags of house blend are packed at our Buda roastery. They ship today, and you’ll get a tracking email as soon as the carrier scans the box. If you’d rather pick them up, we can hold the order for Thursday office hours or a Friday appointment. Just say which you prefer and I’ll set it up.

Thanks,
Joe the Coffee Guy`,Fn=m.span`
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
`,In=m(An)`
  align-items: flex-end;
`,Ln=m.textarea`
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
  height: auto;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px solid ${F.inputFocusBorder};
  border-radius: 20px;
  background: ${P.white};
  color: ${F.agentBubbleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  resize: none;

  &:focus {
    outline: none;
  }
`;function Rn(){return(0,N.jsxs)(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[(0,N.jsx)(`circle`,{cx:`20`,cy:`20`,r:`20`,fill:`#f3d5c4`}),(0,N.jsx)(`circle`,{cx:`20`,cy:`16`,r:`7`,fill:`#e2b394`}),(0,N.jsx)(`path`,{d:`M8 36c2.2-7 7-10 12-10s9.8 3 12 10`,fill:`#c98462`}),(0,N.jsx)(`path`,{d:`M13 15c1.2-3 3.4-4.5 7-4.5 2.2 0 4 .6 5.4 1.8`,fill:`#3d2a22`}),(0,N.jsx)(`circle`,{cx:`17.2`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`}),(0,N.jsx)(`circle`,{cx:`22.6`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`})]})}function zn({onClose:e}){let[t,n]=(0,M.useState)(Pn),r=(0,M.useRef)(null);return(0,M.useLayoutEffect)(()=>{let e=r.current;e&&(e.style.height=`auto`,e.style.height=`${e.scrollHeight}px`)},[t]),(0,N.jsx)(L,{width:544,onClose:e,labelledBy:`example-ticket-title`,fill:!0,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),(0,N.jsxs)(gn,{children:[(0,N.jsx)(R,{id:`example-ticket-title`,children:`We created an example customized ticket`}),(0,N.jsx)(z,{children:`Respond like an agent with our copilot assist.`})]}),(0,N.jsxs)(_n,{children:[(0,N.jsxs)(Cn,{children:[(0,N.jsx)(Fn,{children:(0,N.jsx)(Rn,{})}),(0,N.jsxs)(Tn,{children:[(0,N.jsx)(En,{children:`Customer Ticket`}),(0,N.jsx)(Dn,{children:`Hi, I ordered two bags of the house blend yesterday for our office (order #1842) and tracking still says it hasn't shipped. We're in Buda — could I pick it up instead?`})]})]}),(0,N.jsxs)(In,{children:[(0,N.jsx)(Ln,{ref:r,"aria-label":`Copilot suggested reply`,spellCheck:!1,value:t,onChange:e=>n(e.target.value)}),(0,N.jsx)(Mn,{type:`button`,children:`Send`})]})]}),(0,N.jsx)(B,{style:{justifyContent:`flex-end`},children:(0,N.jsx)(nt,{type:`button`,onClick:e,children:`Done`})})]})})}function Bn({onClose:e}){return(0,N.jsx)(L,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),(0,N.jsxs)(gn,{children:[(0,N.jsx)(R,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,N.jsx)(z,{children:`The more knowledge, the more it can answer.`})]}),(0,N.jsxs)(_n,{children:[(0,N.jsxs)(Cn,{children:[(0,N.jsx)(wn,{"aria-hidden":`true`}),(0,N.jsxs)(Tn,{children:[(0,N.jsx)(En,{children:`AI agent`}),(0,N.jsx)(Dn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,N.jsx)(On,{children:Nn.map((e,t)=>(0,N.jsx)(kn,{type:`button`,$index:t,children:e},e))}),(0,N.jsxs)(An,{children:[(0,N.jsx)(jn,{children:`Ask AI agent a question`}),(0,N.jsx)(Mn,{type:`button`,children:`Send`})]})]}),(0,N.jsxs)(B,{children:[(0,N.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,N.jsx)(te,{})]}),(0,N.jsx)(nt,{type:`button`,onClick:e,children:`Done`})]})]})})}var Vn=m.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Hn=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Un=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,Wn=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,Gn=m.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${P.grey[100]};
  border-radius: 4px;
`,Kn=m.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,qn=m.div`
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
`,Jn=m.div`
  padding-left: 28px;
`;function Yn({onClose:e}){let[t,n]=(0,M.useState)(`gmail`),[r,i]=(0,M.useState)(!0);return(0,N.jsx)(L,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),(0,N.jsxs)(Vn,{children:[(0,N.jsxs)(Hn,{children:[(0,N.jsx)(R,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,N.jsx)(z,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,N.jsxs)(Un,{children:[(0,N.jsx)(Wn,{children:`Choose your support email provider`}),(0,N.jsxs)(Gn,{children:[(0,N.jsxs)(Kn,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(E,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,N.jsx)(O,{children:`Gmail`})})}),t===`gmail`&&(0,N.jsx)(Jn,{children:(0,N.jsx)(T,{children:(0,N.jsx)(f,{checked:r,onChange:e=>i(e.target.checked),children:(0,N.jsx)(O,{children:`Create tickets from last 50 emails`})})})})]}),(0,N.jsx)(qn,{children:(0,N.jsx)(`img`,{src:w,alt:``})})]}),(0,N.jsxs)(Gn,{children:[(0,N.jsx)(Kn,{children:(0,N.jsx)(T,{children:(0,N.jsx)(E,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,N.jsx)(O,{children:`Microsoft Exchange`})})})}),(0,N.jsx)(qn,{children:(0,N.jsx)(`img`,{src:Te,alt:``})})]}),(0,N.jsx)(Gn,{children:(0,N.jsx)(Kn,{children:(0,N.jsx)(T,{children:(0,N.jsxs)(E,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,N.jsx)(O,{children:`Another email`}),(0,N.jsx)(d,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,N.jsxs)(B,{children:[(0,N.jsx)(lt,{type:`button`,onClick:e,children:`Close`}),(0,N.jsx)(ut,{type:`button`,onClick:e,children:`Next`})]})]})})}var Xn=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Zn=m.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Qn=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,$n=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,er=m.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${P.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,tr=m.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${P.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,nr=m.button`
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
`,rr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`;function ir({onClose:e}){return(0,N.jsx)(L,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),(0,N.jsxs)(Xn,{children:[(0,N.jsxs)(Hn,{children:[(0,N.jsx)(R,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,N.jsx)(z,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,N.jsxs)(Zn,{children:[(0,N.jsxs)(Qn,{children:[(0,N.jsx)(rr,{children:`Send an email invite`}),(0,N.jsx)(er,{type:`email`,"aria-label":`Send an email invite`})]}),(0,N.jsxs)(Qn,{children:[(0,N.jsxs)($n,{children:[(0,N.jsx)(rr,{children:`Give them a role`}),(0,N.jsx)(l,{"aria-hidden":`true`,width:16,height:16})]}),(0,N.jsxs)(tr,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,N.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,N.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,N.jsx)(nr,{type:`button`,children:`+ Add`})]})]}),(0,N.jsxs)(B,{children:[(0,N.jsx)(lt,{type:`button`,onClick:e,children:`Close`}),(0,N.jsx)(ut,{type:`button`,onClick:e,children:`Invite`})]})]})})}var ar={primary:`#191919`,desc:`#797979`},or=m.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,sr=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,cr=m.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${F.titleFg};
`,lr=m.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,ur=m.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${F.cardBorder};
  border-radius: 8px;
  background: ${P.white};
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
`,dr=m.div`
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
    color: ${F.titleFg};
  }
`,fr=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,pr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${ar.primary};
`,mr=m.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${ar.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,hr=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${P.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,gr=m.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,_r=m.button`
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
`,vr=m(_r)`
  border: none;
  background: transparent;
  color: ${F.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,yr=m(_r)`
  border: none;
  background: ${F.emphasisFg};
  color: ${P.white};

  &:hover {
    opacity: 0.9;
  }
`,br=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:n},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:fe},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:y},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:s},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:c}];function xr({onClose:e}){return(0,N.jsx)(L,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),(0,N.jsxs)(or,{children:[(0,N.jsxs)(sr,{children:[(0,N.jsx)(cr,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,N.jsx)(z,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,N.jsx)(lr,{children:br.map(e=>(0,N.jsxs)(ur,{type:`button`,children:[(0,N.jsx)(dr,{children:e.icon===`file`?(0,N.jsx)(ae,{"aria-hidden":`true`}):(0,N.jsx)(`img`,{src:e.img,alt:``})}),(0,N.jsxs)(fr,{children:[(0,N.jsx)(pr,{children:e.title}),(0,N.jsx)(mr,{children:e.desc})]})]},e.id))})]}),(0,N.jsxs)(hr,{children:[(0,N.jsx)(vr,{type:`button`,onClick:e,children:`Cancel`}),(0,N.jsxs)(gr,{children:[(0,N.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,N.jsx)(te,{})]}),(0,N.jsx)(yr,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var Sr=544,Cr=433,wr=433,Tr=866,V=`cubic-bezier(0.16, 1, 0.3, 1)`,Er=1e3,Dr=620,Or=v`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,kr=m.div`
  width: 100%;
  animation: ${Or} 0.32s ${V} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ar=m.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,jr=m.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?Cr:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${P.white};
  border-right: 1px solid ${F.subtleBorder};
  transition: width 0.44s ${V}, opacity 0.32s ${V},
    transform 0.44s ${V};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${F.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Mr=m.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${Cr}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,Nr=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Pr=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Fr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,Ir=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Lr=m.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${F.subtleBorder};
  background: ${P.white};
`,Rr=m.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,zr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,Br=m.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${P.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,Vr=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Hr=m.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${F.subtleBorder};
  border-radius: 12px;
  background: ${P.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,Ur=m.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,Wr=m.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Gr=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Kr=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.titleFg};
`,qr=m.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${F.titleFg};
`,Jr=m.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${F.emphasisFg};
  color: ${P.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Yr=m.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${F.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${F.emphasisFg};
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
`,Xr=m(gn)`
  gap: 4px;
`,Zr=v`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Qr=v`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,$r=m(Cn)`
  animation: ${Zr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${bn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ei=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${Qr} 0.4s ${V} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ti=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?wr:Sr}px;
  transition: width 0.44s ${V};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ni=m.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${F.blueBg};
  min-height: 560px;
`,ri=m.div`
  padding: 40px 24px 0;
`,ii=m.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${P.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,ai=m.div`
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
`,oi=m(_n)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${V};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,si=m(z)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${V}, transform 0.32s ${V};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,ci=m.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${V};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,li=m.div`
  overflow: hidden;
  min-height: 0;
`,ui=m.div`
  flex: 1 1 auto;
  min-height: 12px;
`,di=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,fi=m(kn)`
  animation-delay: ${({$index:e})=>e*Sn}ms;
`,pi=520,mi=600,hi=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:_},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:g},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:ue}];function gi({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,M.useState)(!1),[s,c]=(0,M.useState)(`professional`),[l,u]=(0,M.useState)(!1),[d,f]=(0,M.useState)(!1),[p,m]=(0,M.useState)(!1),h=(0,M.useRef)(0);return(0,M.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,M.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),pi),window.setTimeout(()=>f(!0),mi)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,N.jsx)(L,{width:p?i??Er:a?Tr:Sr,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,instantOverlay:!0,slowEnter:!0,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),Dr),!0))};return p?(0,N.jsx)(kr,{ref:n,children:r?(0,N.jsx)(r,{}):(0,N.jsx)(ne,{})}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(I,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,N.jsx)(j,{})}),(0,N.jsxs)(Ar,{children:[(0,N.jsxs)(jr,{$open:a,"aria-hidden":!a,children:[(0,N.jsxs)(Mr,{children:[(0,N.jsxs)(Nr,{children:[(0,N.jsx)(R,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,N.jsx)(z,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,N.jsxs)(Pr,{children:[(0,N.jsx)(Fr,{children:`Customize tone and voice`}),(0,N.jsxs)(Ir,{children:[(0,N.jsxs)(Rr,{children:[(0,N.jsx)(zr,{children:`AI agent name`}),(0,N.jsx)(Br,{children:`AI agent`})]}),(0,N.jsxs)(Rr,{$gap:12,children:[(0,N.jsx)(zr,{children:`Conversation style`}),(0,N.jsx)(Vr,{children:hi.map(e=>(0,N.jsxs)(Hr,{children:[(0,N.jsx)(Ur,{"aria-hidden":`true`,children:(0,N.jsx)(Wr,{src:e.img,alt:``})}),(0,N.jsxs)(Gr,{children:[(0,N.jsx)(Kr,{children:e.title}),e.sub&&(0,N.jsx)(qr,{children:e.sub})]}),s===e.id?(0,N.jsxs)(Jr,{children:[(0,N.jsx)(b,{"aria-hidden":`true`}),`Selected`]}):(0,N.jsx)(Yr,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,N.jsx)(Lr,{children:(0,N.jsx)(nt,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,N.jsx)(ti,{$expanded:a,children:a?(0,N.jsxs)(ni,{children:[(0,N.jsx)(ri,{children:(0,N.jsx)(ii,{children:`Ask your AI agent questions`})}),(0,N.jsxs)(ai,{children:[(0,N.jsxs)($r,{children:[(0,N.jsx)(wn,{"aria-hidden":`true`}),(0,N.jsxs)(Tn,{children:[(0,N.jsx)(En,{children:`AI agent`}),(0,N.jsx)(Dn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,N.jsx)(ui,{"aria-hidden":`true`}),(0,N.jsx)(ci,{$open:d,children:(0,N.jsx)(li,{children:(0,N.jsxs)(ei,{children:[(0,N.jsx)(di,{children:Nn.map((e,t)=>(0,N.jsx)(fi,{type:`button`,$index:t,children:e},e))}),(0,N.jsxs)(An,{children:[(0,N.jsx)(jn,{children:`Ask AI agent a question`}),(0,N.jsx)(Mn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(Xr,{children:[(0,N.jsx)(R,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,N.jsx)(si,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,N.jsxs)(oi,{$compact:!d,children:[(0,N.jsxs)($r,{children:[(0,N.jsx)(wn,{"aria-hidden":`true`}),(0,N.jsxs)(Tn,{children:[(0,N.jsx)(En,{children:`AI agent`}),(0,N.jsx)(Dn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,N.jsx)(ui,{"aria-hidden":`true`}),(0,N.jsx)(ci,{$open:d,children:(0,N.jsx)(li,{children:(0,N.jsxs)(ei,{children:[(0,N.jsx)(di,{children:Nn.map((e,t)=>(0,N.jsx)(fi,{type:`button`,$index:t,children:e},e))}),(0,N.jsxs)(An,{children:[(0,N.jsx)(jn,{children:`Ask AI agent a question`}),(0,N.jsx)(Mn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,N.jsxs)(B,{children:[(0,N.jsx)(rt,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,N.jsx)(nt,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var _i=m.div`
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
`;var vi=m.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,yi=m.div`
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
  background: ${F.successBg};
  color: ${P.white};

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
  color: ${F.emphasisFg};
`;var bi=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${F.emphasisFg};
  color: ${P.white};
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
`,xi=m.div`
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
`,Si=m.span`
  display: inline-flex;
  color: #03363d;

  svg {
    width: 45px;
    height: 45px;
  }
`,Ci=m.span`
  display: block;
  margin-top: 8px;
  font-size: 32px;
  line-height: 1;
`,wi=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;

  @media (max-width: 900px) {
    align-items: center;
  }
`,Ti=m(B)`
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
`,Ei=m.img`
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
`;function Di({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,N.jsx)(L,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(_i,{children:[(0,N.jsxs)(xi,{children:[(0,N.jsx)(wi,{children:(0,N.jsx)(Si,{"aria-hidden":`true`,children:(0,N.jsx)(ze,{})})}),(0,N.jsxs)(R,{id:`v4-completion-title`,children:[`You've seen only some of what Zendesk can do`,` `,(0,N.jsx)(Ci,{role:`img`,"aria-label":`Celebrate`,children:`🎉`})]}),(0,N.jsx)(z,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,N.jsxs)(vi,{"aria-hidden":`true`,children:[(0,N.jsx)(yi,{}),(0,N.jsx)(Ei,{src:o,alt:``})]})]}),(0,N.jsxs)(Ti,{children:[(0,N.jsx)(nt,{type:`button`,onClick:e,children:`See plan options`}),(0,N.jsx)(bi,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var Oi=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,ki=m.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${F.emphasisFg};
`,Ai=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.emphasisFg};
`,ji=m.div`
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
`,Mi=m.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?P.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,Ni=m.div`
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
`,Pi=m.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${F.emphasisFg};
`,Fi=m.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,Ii=m.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${F.emphasisFg};
`,Li=m.div`
  font-size: 12px;
  line-height: 16px;
  color: ${F.emphasisFg};
`,Ri=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${F.emphasisFg};
  color: ${P.white};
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
`,zi=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.emphasisFg};
`,Bi=m.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Vi=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.emphasisFg};
`,Hi=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ui=m.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${F.emphasisFg};
`,Wi=m.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${F.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${F.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,Gi=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,Ki=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${F.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,qi=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Ji({onNotNow:e,onClose:t}){return(0,N.jsx)(L,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(Oi,{children:[(0,N.jsx)(ki,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,N.jsx)(Ai,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,N.jsx)(ji,{children:qi.map(e=>(0,N.jsxs)(Mi,{$recommended:e.recommended,children:[e.tag&&(0,N.jsx)(Ni,{children:e.tag}),(0,N.jsx)(Pi,{children:e.name}),(0,N.jsxs)(Fi,{children:[(0,N.jsx)(Ii,{children:e.price}),(0,N.jsxs)(Li,{children:[`per agent / month`,(0,N.jsx)(`br`,{}),`billed annually`]})]}),(0,N.jsx)(Ri,{type:`button`,children:`Select plan`}),(0,N.jsx)(zi,{children:e.desc}),(0,N.jsx)(Bi,{}),(0,N.jsx)(Vi,{children:e.featuresTitle}),(0,N.jsx)(Hi,{children:e.features.map(e=>(0,N.jsxs)(Ui,{children:[e.ai&&(0,N.jsxs)(Wi,{children:[(0,N.jsx)(C,{}),`AI`]}),(0,N.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,N.jsxs)(Gi,{children:[(0,N.jsx)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,N.jsx)(Ki,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var H=de,U={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Yi=H.white,Xi=H.white;H.white,H.white;var W=`cubic-bezier(0.16, 1, 0.3, 1)`,Zi=`cubic-bezier(0.33, 0, 0.2, 1)`,G=360,Qi=720,$i=1e3,ea=216,ta=392,na=`100%`,ra=x`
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
`;var ia=v`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,aa=v`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,oa=560,sa=v`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,ca=v`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-6px) scale(0.99);
  }
`,la=v`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ua=v`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,da=v`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,fa=v`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,pa=v`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,ma=m.article`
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
    padding: 16px 8px;
  }
`,ha=m.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,ga=m.section`
  margin-bottom: 24px;
`,_a=m.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,va=m(t)`
  width: 18px;
  height: 18px;
  color: ${U.accent};
  flex-shrink: 0;
`,ya=m.ul`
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
`,ba=m.button`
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
`;function xa(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Sa({children:e}){let t=xa();return(0,N.jsx)(ba,{type:`button`,onMouseMove:t,children:e})}var Ca=m.span`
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
`;function wa({children:e,icon:t,...n}){let r=xa();return(0,N.jsxs)(ba,{type:`button`,onMouseMove:r,...n,children:[t&&(0,N.jsx)(Ca,{children:(0,N.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ta=m.button`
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
`;function Ea({children:e,icon:t,...n}){return(0,N.jsxs)(Ta,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,N.jsx)(t,{"aria-hidden":`true`}),e]})}var Da=m.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  margin-bottom: 20px;
`,Oa=m.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`,ka=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Aa=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
`,ja=m.div`
  width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,Ma=m.div`
  height: 100%;
  background: ${U.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Na=m(le)`
  && {
    margin: 0;
    color: ${U.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Pa=m.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${H.white};
  border: 1px solid ${U.cardBorder};
  border-radius: 16px;
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Fa=m.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: min-content;
  display: flex;
  flex-direction: column;
  background: ${H.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
  }
`,Ia=m.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,La=m.div`
  position: absolute;
  left: 0;
  width: ${na};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Xi:Yi};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${G}ms ${W},
    height ${G}ms ${W};

  ${({$wiping:e})=>e&&u`
      animation: ${ia} ${Qi}ms ${Zi} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Ra=m.li`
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
    ${({$open:e})=>e?U.inputBorder:U.cardBorder};
  isolation: isolate;
  background: ${({$open:e,$done:t})=>e?t?U.green100:U.blue100:`transparent`};

  /* Closed rows stay opaque white so the glow cannot show through. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({$open:e})=>e?`transparent`:H.white};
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
`,za=m.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${ea}px;
  height: ${ea}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Ba=m.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${ea}px;
  height: ${ea}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Va=m.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${U.linkFg};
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
`,Ha=m.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${aa} ${G}ms ${W} both;

  @media (max-width: 480px) {
    padding-left: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ua=m.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${G}ms ${W};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Wa=m.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 480px) {
    gap: 16px;
  }
`,Ga=m.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${aa} ${G}ms ${W} both;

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
`,Ka=m.span`
  display: inline-flex;
  transition: transform ${G}ms ${W};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,qa=m.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&u`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Ja=m.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Ya=m.button`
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
    color: ${({$done:e})=>e?U.successFg:H.grey[600]};
  }

  ${({$done:e})=>e&&u`
      animation: ${pa} 0.32s ${W} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Xa=m.button`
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
`,Za=m.button`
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
`,Qa=m(Za)`
  height: 40px;
  padding: 10px 16px;
  background: ${U.emphasis};
  color: ${H.white};
`,$a=m(Za)`
  background: transparent;
  color: ${U.emphasis};
`,eo=m.button`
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
`,to=m.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,no=m.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${U.emphasis};
  white-space: nowrap;
`,ro=m.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${U.eyebrowFg};
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,io=m.span`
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
    color: ${U.eyebrowFg};
  }
`,ao=m.span`
  display: block;
  max-width: 148px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  letter-spacing: -0.0004px;
  text-align: center;
  color: ${U.eyebrowFg};

  & > span {
    white-space: nowrap;
  }
`;function oo(e){let t=e.match(/^(.*\.)([^.]+\.[^.]+)$/);return t?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`span`,{children:t[1]}),(0,N.jsx)(`wbr`,{}),(0,N.jsx)(`span`,{children:t[2]})]}):e}var so=v`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,co=v`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,lo=m.div`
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
  animation: ${({$closing:e})=>e?u`
          ${co} 0.22s ease-in both
        `:u`
          ${so} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,uo=m.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${U.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,fo=m.div`
  flex: 1 1 0;
  min-width: 0;
`,po=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${U.successFg};
`,mo=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${U.emphasis};
`,ho=m.button`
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
`,go=3200,_o=220;function vo({onDismiss:e}){let[t,n]=(0,M.useState)(!1);return(0,M.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),go);return()=>window.clearTimeout(e)},[]),(0,M.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,_o);return()=>window.clearTimeout(n)},[t,e]),(0,N.jsxs)(lo,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,N.jsx)(uo,{"aria-hidden":`true`,children:(0,N.jsx)(p,{})}),(0,N.jsxs)(fo,{children:[(0,N.jsx)(po,{children:`Copied email to clipboard`}),(0,N.jsx)(mo,{children:`Send an email to see how your support is shaping up`})]}),(0,N.jsx)(ho,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,N.jsx)(j,{})})]})}var yo={primary:Qa,basic:$a};function bo(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,N.jsx)(Ea,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,N.jsx)(wa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,N.jsxs)(eo,{type:`button`,onClick:e.onClick,...t,children:[(0,N.jsx)(je,{"aria-hidden":`true`}),(0,N.jsxs)(to,{children:[(0,N.jsx)(no,{children:e.label}),(0,N.jsx)(ro,{children:e.sublabel})]})]},e.label);let n=yo[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,N.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,N.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,N.jsx)(i,{"aria-hidden":`true`})]},e.label)}function xo(e){return(0,N.jsx)(wo,{children:e.map(e=>(0,N.jsxs)(To,{children:[(0,N.jsx)(Eo,{children:e.heading}),bo({...e,sublabel:void 0}),e.sublabel&&(0,N.jsx)(ao,{children:oo(e.sublabel)})]},e.heading))})}function So(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,N.jsxs)(wo,{children:[t&&(0,N.jsxs)(To,{children:[(0,N.jsx)(Eo,{children:`For admins like you`}),bo(t)]}),n&&(0,N.jsxs)(To,{children:[(0,N.jsx)(Eo,{children:`For your team`}),bo(n)]})]})}var Co=(0,M.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(0,N.jsxs)(Ja,{"data-accordion-chrome":!0,$open:t,children:[t?(0,N.jsx)(_e,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,N.jsx)(he,{tag:`h3`,style:{margin:0,color:U.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,N.jsx)(le,{style:{margin:0,color:U.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,N.jsxs)(Ra,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,N.jsx)(Ba,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,N.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,N.jsxs)(qa,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,N.jsx)(Ya,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,N.jsx)(h,{"aria-hidden":`true`}):(0,N.jsx)(Ne,{"aria-hidden":`true`})}),p,(0,N.jsx)(Xa,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,N.jsx)(Ka,{$open:t,"aria-hidden":`true`,children:(0,N.jsx)(ye,{})})})]}),(0,N.jsx)(Ua,{$open:t,children:(0,N.jsxs)(Wa,{children:[t&&s.length>0&&(0,N.jsxs)(Ga,{children:[c===`copilot-columns`?So(s):c===`headed-columns`?xo(s):s.map(e=>bo(e)),c!==`headed-columns`&&s.filter(e=>e.variant===`share-email`&&e.sublabel).map(e=>(0,N.jsx)(io,{children:e.sublabel},e.sublabel))]}),t&&(0,N.jsx)(Ha,{children:(0,N.jsx)(Va,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),wo=m.div`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 32px;
  align-items: start;
  width: 100%;

  @media (max-width: 480px) {
    justify-content: space-evenly;
    gap: 8px;
  }
`,To=m.div`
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
`,Eo=m.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${U.emphasis};
`,Do=m.aside`
  position: relative;
  flex: 0 0 ${ta}px;
  width: ${ta}px;
  min-width: ${ta}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border-left: 1px solid ${U.visualBorder};
  overflow: hidden;

  @media (max-width: 1024px) {
    ${({$fixedSide:e})=>e?``:`
    flex: none;
    width: 100%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid ${U.visualBorder};
    min-height: 280px;
    `}
  }

  @media (max-width: 640px) {
    display: ${({$fixedSide:e})=>e?`block`:`none`};
  }
`,Oo=m.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${oa}ms ${W}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ko=m.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Ao=m.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e,$duration:t})=>e?u`${e} ${t??G}ms ${t?`cubic-bezier(0.33, 0, 0.2, 1)`:W} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function jo(e,t){return e&&t?U.green100:U.blue200}var Mo=[`What can copilot do?`,`Help me get started`],No={"ai-agent":k,knowledge:Ce,copilot:oe,default:Fe},Po={"ai-agent":be,knowledge:pe,copilot:A},Fo=`support@joescoffee.zendesk.com`;function Io(e){return e?[{label:`Ask AI agent customer questions`,icon:Pe,variant:`primary`}]:[{label:`Create an AI agent`,icon:Pe,variant:`primary`}]}function Lo(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function Ro(e,t=!1){return e.id===`ai-agent`?Lo(t):e.description}var K=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Pe,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Me,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Guides agents, helps admins.`,layout:`copilot-columns`,actions:[{label:`What it does`,icon:t,variant:`copilot-prompt`,column:`admin`},{label:`See a ticket`,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Connect your email, or start with one we made for you.`,layout:`headed-columns`,actions:[{heading:`Already have one`,label:`Connect email`,icon:ke,variant:`primary`},{heading:`Need one now`,label:`Copy address`,sublabel:Fo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:Ae,variant:`primary`}]}],zo=K.length;function Bo(e){return e?K.findIndex(t=>t.id===e):-1}function Vo(e){return e===`knowledge`}function Ho(e){return e===`copilot`}var q=`idle`;function Uo(e,t){return e&&t?t:q}function Wo(e){return e===q?Ie:No[e]||No.default}function Go(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function Ko({aiGlowOpen:e,openRowDone:t}){return e?(0,N.jsx)(za,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,N.jsx)(`img`,{src:t?Le:Re,alt:``})}):null}function qo({taskId:e,active:t,done:n,forceDirection:r,fixedSide:i=!1,revealMs:a}){let o=Uo(t,e),s=(0,M.useRef)(o),c=(0,M.useRef)(!0),l=a??G,u=typeof a==`number`,[d,f]=(0,M.useState)(!1),[p,m]=(0,M.useState)({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:u});(0,M.useEffect)(()=>{f(!0)},[]),(0,M.useLayoutEffect)(()=>{if(c.current){c.current=!1,s.current=o;return}let e=s.current;if(e===o)return;let t=Bo(e===q?null:e),n=Bo(o===q?null:o),i=1;r===1||r===-1?i=r:t<0&&n>=0?i=1:n<0&&t>=0?i=-1:n>t?i=1:n<t&&(i=-1),m({outgoingVisualKey:e||null,incomingVisualKey:o,direction:i,animateEnter:e===q});let a=window.setTimeout(()=>{m({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:!1}),s.current=o},l);return()=>window.clearTimeout(a)},[o,r,l]);let h=jo(t,n),g=p.incomingVisualKey??o,_=g===q,v=Vo(g),y=Ho(g),b=u?sa:p.direction>0?la:ua,x=u?ca:p.direction>0?da:fa;return(0,N.jsxs)(Do,{$fixedSide:i,"aria-label":`Task preview`,children:[(0,N.jsx)(Oo,{$color:h,$animate:d}),(0,N.jsxs)(ko,{children:[p.outgoingVisualKey&&(0,N.jsx)(Ao,{$layered:!0,$idleVisual:p.outgoingVisualKey===q,$copilotVisual:Ho(p.outgoingVisualKey),$knowledgeVisual:Vo(p.outgoingVisualKey),$animation:x,$duration:u?l:void 0,src:Wo(p.outgoingVisualKey),alt:``}),g&&(0,N.jsx)(Ao,{$layered:!!p.outgoingVisualKey,$idleVisual:_,$copilotVisual:y,$knowledgeVisual:v,$animation:p.outgoingVisualKey||p.animateEnter?b:void 0,$duration:u?l:void 0,src:Wo(g),alt:_?``:Po[g]??``})]})]})}function Jo(){let e=K[0];return(0,N.jsx)(Ia,{children:(0,N.jsx)(Co,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:Ro(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function Yo({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,initialModal:i=null}){let a=e>(0,M.useRef)(e).current,o=r&&!a,[s,c]=(0,M.useState)(()=>r?null:K[0].id),[l,u]=(0,M.useState)({}),[d,f]=(0,M.useState)(null),[p,m]=(0,M.useState)(i===`ask-agent`?`ask-agent`:null),[h,g]=(0,M.useState)(!1),_=(0,M.useRef)(l),v=(0,M.useRef)(0),y=(0,M.useRef)(null),[b,x]=(0,M.useState)(null),[ee,S]=(0,M.useState)(null),C=(0,M.useCallback)(e=>e===`ai-agent`?a||!!l[`ai-agent`]:!!l[e],[a,l]),w=(0,M.useCallback)(()=>{let e=y.current,{openRowGradient:t,aiGlowOpen:n}=Go(e,s);x(t),S(n)},[s]);(0,M.useEffect)(()=>{_.current=l},[l]),(0,M.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,M.useEffect)(()=>{if(!d)return;let e=window.setTimeout(()=>f(null),Qi);return()=>window.clearTimeout(e)},[d]),(0,M.useEffect)(()=>{!a||!t||(u(e=>({...e,"ai-agent":!0})),c(`knowledge`))},[a,t]);let T=s?C(s):!1,E=e=>{c(t=>t===e?null:e)},D=(e,t)=>{if(t.stopPropagation(),l[e]){window.clearTimeout(v.current),f(null),u(t=>({...t,[e]:!1})),c(e);return}f(e),u(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=_.current,n=K.findIndex(t=>t.id===e),r=[...K.slice(n+1),...K.slice(0,n)].find(e=>!t[e.id]);r&&c(r.id)},$i)},O=K.reduce((e,t)=>t.id===`ai-agent`?e+(a||l[`ai-agent`]?1:0):e+ +!!l[t.id],0),te=O===zo,[ne,k]=(0,M.useState)(!1),[re,A]=(0,M.useState)(!1),[ie,ae]=(0,M.useState)(!1),oe=(0,M.useRef)(!1);(0,M.useEffect)(()=>{te&&!oe.current&&(oe.current=!0,k(!0))},[te]);let se=(0,M.useCallback)(()=>{k(!1),A(!0)},[]),ce=(0,M.useCallback)(()=>{k(!1),ae(!0)},[]),le=(0,M.useCallback)(()=>{A(!1),k(!0)},[]),ue=(0,M.useCallback)(()=>{A(!1),ae(!0)},[]);(0,M.useLayoutEffect)(()=>{w();let e=y.current;if(!e)return;let t=s?e.querySelector(`[data-v7-accordion-item][data-task-id="${s}"]`):null,n=new ResizeObserver(w);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,w),()=>{n.disconnect(),window.removeEventListener(`resize`,w)}},[s,w,a,t,d,l]);let de=(0,M.useCallback)(async()=>{try{await navigator.clipboard.writeText(Fo)}catch{let e=document.createElement(`textarea`);e.value=Fo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}g(!0)},[]),fe=(0,M.useCallback)(()=>g(!1),[]),pe=(e,t=!1)=>(e.id===`ai-agent`?Io(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>m(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>m(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>m(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>m(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>m(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:de}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>m(`invite-team`)}:t),me=e=>{let i=e.id===`ai-agent`;if(i&&r&&!a)return(0,N.jsx)(Co,{taskId:e.id,open:s===e.id,done:!1,wiping:!1,title:e.title,description:Ro(e,!1),actions:pe(e,!1),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);if(i&&a)return(0,N.jsx)(Co,{taskId:e.id,ref:n,hidden:!t,open:s===e.id,done:!0,wiping:!1,title:e.title,description:Ro(e,!0),actions:pe(e,!0),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);let c=!o&&s===e.id,u=e.id===`ai-agent`?C(`ai-agent`):!!l[e.id];return(0,N.jsx)(Co,{taskId:e.id,open:c,done:u,wiping:d===e.id,title:e.title,description:Ro(e,u),actions:pe(e,u),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id)},ge=o&&s===`ai-agent`,ve=ge?`ai-agent`:s,ye=ge||!o&&!!s,be=ge?!1:ve?C(ve):!1;return ie?(0,N.jsx)(Os,{}):(0,N.jsxs)(ma,{"aria-labelledby":`launchpad-heading`,children:[(0,N.jsx)(ra,{}),(0,N.jsx)($o,{}),(0,N.jsx)(es,{}),(0,N.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,N.jsxs)(Da,{children:[(0,N.jsxs)(Oa,{children:[(0,N.jsxs)(ka,{children:[(0,N.jsx)(_e,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:U.defaultFg},children:`Set up your trial essentials`}),(0,N.jsx)(he,{style:{margin:0,color:U.descFg},children:`We've started your trial with content from your website. Keep going to see more.`})]}),(0,N.jsxs)(Na,{children:[O,` of `,zo,` completed`]})]}),(0,N.jsx)(Aa,{children:(0,N.jsx)(ja,{role:`meter`,"aria-label":`Trial essentials completed`,"aria-valuemin":0,"aria-valuemax":zo,"aria-valuenow":O,children:(0,N.jsx)(Ma,{style:{width:`${O/zo*100}%`}})})})]}),(0,N.jsxs)(Pa,{children:[(0,N.jsxs)(Fa,{ref:y,children:[(0,N.jsx)(Ko,{aiGlowOpen:ee,openRowDone:T}),b&&d===s&&(0,N.jsx)(La,{$top:b.top,$height:b.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,N.jsx)(Ia,{"data-v7-accordion":!0,children:K.map(e=>me(e))})]}),(0,N.jsx)(qo,{taskId:ve,active:ye,done:be})]})]}),p===`articles`&&(0,N.jsx)(hn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>m(null),onResolved:()=>m(null)}),p===`add`&&(0,N.jsx)(xr,{onClose:()=>m(null)}),p===`ask-agent`&&(0,N.jsx)(Bn,{onClose:()=>m(null)}),p===`example-ticket`&&(0,N.jsx)(zn,{onClose:()=>m(null)}),p===`connect-email`&&(0,N.jsx)(Yn,{onClose:()=>m(null)}),p===`invite-team`&&(0,N.jsx)(ir,{onClose:()=>m(null)}),ne&&!re&&(0,N.jsx)(Di,{onSeePlans:se,onKeepExploring:ce,onClose:()=>k(!1)}),re&&(0,N.jsx)(Ji,{onNotNow:ue,onClose:le}),h&&(0,We.createPortal)((0,N.jsx)(vo,{onDismiss:fe}),document.body)]})}var Xo=()=>Object.fromEntries(K.map(e=>[e.id,!0]));function Zo(){let[e,t]=(0,M.useState)(null),[n,r]=(0,M.useState)(Xo),[i,a]=(0,M.useState)(null),[o,s]=(0,M.useState)(null),[c,l]=(0,M.useState)(!1),u=(0,M.useRef)(null),[d,f]=(0,M.useState)(null),[p,m]=(0,M.useState)(null),h=(0,M.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=Go(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,M.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Qi);return()=>window.clearTimeout(e)},[i]),(0,M.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,M.useCallback)(async()=>{try{await navigator.clipboard.writeText(Fo)}catch{let e=document.createElement(`textarea`);e.value=Fo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,M.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?Io(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>s(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(ra,{}),(0,N.jsxs)(Pa,{children:[(0,N.jsxs)(Fa,{ref:u,children:[(0,N.jsx)(Ko,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,N.jsx)(La,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,N.jsx)(Ia,{"data-v7-accordion":!0,children:K.map(t=>{let r=!!n[t.id];return(0,N.jsx)(Co,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:Ro(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,N.jsx)(qo,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,N.jsx)(hn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,N.jsx)(xr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,N.jsx)(Bn,{onClose:()=>s(null)}),o===`example-ticket`&&(0,N.jsx)(zn,{onClose:()=>s(null)}),o===`connect-email`&&(0,N.jsx)(Yn,{onClose:()=>s(null)}),o===`invite-team`&&(0,N.jsx)(ir,{onClose:()=>s(null)}),c&&(0,We.createPortal)((0,N.jsx)(vo,{onDismiss:b}),document.body)]})}var Qo=ma;function $o(){return(0,N.jsxs)(ha,{children:[(0,N.jsx)(le,{style:{margin:0,color:U.eyebrowFg},children:`Launchpad`}),(0,N.jsx)(se,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:U.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function es(){return(0,N.jsxs)(ga,{children:[(0,N.jsxs)(_a,{children:[(0,N.jsx)(_e,{tag:`h2`,style:{margin:0,color:U.defaultFg},children:`Get help from admin copilot`}),(0,N.jsx)(va,{"aria-hidden":`true`})]}),(0,N.jsx)(ya,{children:Mo.map(e=>(0,N.jsx)(`li`,{children:(0,N.jsx)(Sa,{children:e})},e))})]})}var ts=de,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},ns=1800,rs=110,is=`cubic-bezier(0.16, 1, 0.3, 1)`,as=392,os=v`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ss=m.section`
  animation: ${os} 0.55s ${is} both;
  animation-delay: ${({$index:e=0})=>e*rs}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cs=m.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,ls=m.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,us=m.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${J.cardBorder};
  border-radius: 16px;
  background: ${ts.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,ds=m.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,fs=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ps=m.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,ms=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,hs=m.div`
  display: flex;
  border-bottom: 1px solid ${J.cardBorder};
`,gs=m.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$active:e})=>e?J.linkFg:J.emphasis};
  cursor: pointer;
  border-bottom: 3px solid ${({$active:e})=>e?J.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${J.defaultFg};
  }
`,_s=m.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${ts.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,vs=m.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${J.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${ts.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${J.cardBorder};
    border-bottom: none;
  }
`,ys=m.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${J.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,bs=m.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,xs=m(le)`
  && {
    margin: 0;
    color: ${J.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Ss=m.button`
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
  color: ${ts.grey[600]};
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
`,Cs=m.div`
  flex: 0 0 ${as}px;
  width: ${as}px;
  min-width: ${as}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${J.green100};
  border: 1px solid ${J.visualBorder};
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
    border-left: 1px solid ${J.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,ws=[`{More stuff}`,`Trial essentials`];ws[0];var Ts=ws[1],Es=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Ds(){let[e,t]=(0,M.useState)(ws[0]);return(0,N.jsxs)(Qo,{"aria-label":`Launchpad`,children:[(0,N.jsx)(ss,{$index:0,children:(0,N.jsx)($o,{})}),(0,N.jsxs)(cs,{children:[(0,N.jsx)(ss,{$index:1,children:(0,N.jsx)(es,{})}),(0,N.jsx)(ss,{$index:2,children:(0,N.jsxs)(ls,{children:[(0,N.jsx)(_e,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Team performance`}),(0,N.jsxs)(us,{children:[(0,N.jsx)(ds,{children:(0,N.jsx)(ge,{"aria-hidden":`true`})}),(0,N.jsxs)(fs,{children:[(0,N.jsx)(he,{isBold:!0,style:{margin:0,color:J.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,N.jsx)(he,{style:{margin:0,color:J.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,N.jsx)(ss,{$index:3,children:(0,N.jsxs)(ls,{children:[(0,N.jsx)(ps,{children:(0,N.jsxs)(ms,{children:[(0,N.jsx)(_e,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Keep exploring`}),(0,N.jsx)(le,{style:{margin:0,color:J.descFg},children:`Get the most out of your x-day trial`})]})}),(0,N.jsx)(hs,{role:`tablist`,children:ws.map(n=>(0,N.jsx)(gs,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Ts?(0,N.jsx)(Zo,{}):(0,N.jsxs)(_s,{children:[(0,N.jsx)(vs,{children:Es.map(e=>(0,N.jsxs)(ys,{children:[(0,N.jsxs)(bs,{children:[(0,N.jsx)(he,{style:{margin:0,color:J.defaultFg},children:e.title}),(0,N.jsx)(xs,{children:e.subtitle})]}),(0,N.jsx)(Ss,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,N.jsx)(ye,{"aria-hidden":`true`})})]},e.id))}),(0,N.jsx)(Cs,{"aria-hidden":`true`,children:(0,N.jsx)(`img`,{src:Fe,alt:``})})]})]})})]})]})}function Os(){let[e,t]=(0,M.useState)(!1);return(0,M.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),ns);return()=>window.clearTimeout(e)},[]),e?(0,N.jsx)(Ds,{}):(0,N.jsx)(ve,{})}function ks(e){return e.split(/\s+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function As(e=``){let t=String(e).trim();if(!t)return`example.com`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./i,``)}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]||`example.com`}}function js(e){let t=(e.split(`.`)[0]||`your business`).replace(/[-_]+/g,` `);if(/coffee/i.test(t)&&!/\s/.test(t)){let e=t.replace(/coffee/i,``);return e.toLowerCase().endsWith(`s`)?`${ks(e.slice(0,-1))}'s Coffee`:`${ks(e)} Coffee`}return ks(t)}function Ms(e){let t=As(e),n=js(t),r=/coffee|cafe|roast|espresso/i.test(t+n),i=r||/shop|store|retail|wear|fashion/i.test(t),a=`Welcome to ${n}`,o=r?`${n} helps neighborhood shops serve great drinks with less wait. We handle orders, memberships, and everyday questions so your team can stay on the floor.`:`${n} is ready to help customers get answers fast. We pulled the essentials from ${t} so your trial starts with content that matches what you do.`,s=r?[{title:`Return & exchange policy`,sub:`Just drafted`},{title:`Shipping times & regions`,sub:`Just drafted`},{title:`Store hours & locations`,sub:`Just drafted`}]:[{title:`About ${n}`,sub:`Just drafted`},{title:`Getting started with support`,sub:`Just drafted`},{title:`Contact & hours`,sub:`Just drafted`}],c=i?`Where is my order #4821?`:`Question about ${n}`,l=i?`Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`:`Thanks for reaching out! Here's what I found, and next steps if you still need help.`,u=i?[`Answer product questions`,`Help with orders`,`Escalate to a human`]:[`Answer common questions`,`Point people to the right help`,`Escalate to a human`];return{host:t,brand:n,overviewTitle:a,overviewBody:o,articles:s,ticketSubject:c,ticketReply:l,ticketFrom:`From Maya · just now`,agentName:`${n} Assistant`,agentSub:`Friendly · grounded in your knowledge`,intents:u,sources:[t,`Help center`],valueHeader:`Ready so far`,valueSub:`For ${n}`}}var Y=de,X={titleFg:`#2f3941`,bodyFg:`#68737d`,border:`#d8dcde`,subtleBorder:`#eae9e8`,canvas:`#dfe8f4`,canvasDone:`#e8f0d8`,headerBg:`#2f3130`,success:`#037f52`,successBg:`#eef8f1`,successBorder:`#b7dfc9`,chipBg:`#f3f6fb`,link:`#1f73b7`,accent:`#8d59b1`,ticketBg:`#f8f9f9`,agentDark:`#16140c`,valuePanelBg:`rgba(255, 255, 255, 0.94)`},Z=`cubic-bezier(0.16, 1, 0.3, 1)`,Ns=`cubic-bezier(0.34, 1.4, 0.64, 1)`,Ps=m.aside`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(120% 80% at 50% 0%, rgba(255, 255, 255, 0.55) 0%, transparent 55%),
    ${({$done:e})=>e?X.canvasDone:X.canvas};
  transition: background-color 420ms ${Z};
`,Fs=m.div`
  position: relative;
  flex: 1;
  min-height: 0;
  padding: 14px 16px 14px;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(220px, 0.8fr);
  gap: 12px;
  align-items: stretch;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    padding: 12px;
    gap: 10px;
  }
`,Is=v`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.985);
    filter: blur(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
`,Ls=v`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`,Rs=v`
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`,zs=v`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Bs=v`
  0% { transform: scale(0.4); opacity: 0; }
  70% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`,Vs=v`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`,Hs=v`
  0% { box-shadow: 0 0 0 0 rgba(3, 127, 82, 0); }
  45% { box-shadow: 0 0 0 5px rgba(3, 127, 82, 0.12); }
  100% { box-shadow: 0 6px 16px rgba(12, 12, 13, 0.08); }
`,Us=v`
  0% { transform: scale(1); }
  40% { transform: scale(1.14); }
  100% { transform: scale(1); }
`,Ws=v`
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Gs=m.div`
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: ${Y.white};
  border: 1px solid ${X.border};
  border-radius: 16px;
  box-shadow: 0 18px 32px rgba(12, 12, 13, 0.14);
  overflow: hidden;
  animation: ${Is} 0.5s ${Z} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ks=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 44px;
  padding: 0 14px;
  background: ${X.headerBg};
  color: ${Y.white};
`,qs=m.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.08px;

  svg {
    width: 18px;
    height: 18px;
  }
`,Js=m.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.92);
  font-size: 11px;
  font-weight: 600;
`,Ys=m.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #5dce8f;
  box-shadow: 0 0 0 3px rgba(93, 206, 143, 0.25);
`,Xs=m.div`
  flex: 1;
  min-height: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
`,Zs=m.h3`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  color: ${X.titleFg};
  letter-spacing: -0.2px;
`,Qs=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,$s=m.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: ${X.chipBg};
  color: ${X.link};
  font-size: 12px;
  font-weight: 600;
  opacity: ${({$on:e})=>+!!e};
  transform: translateY(${({$on:e})=>e?0:4}px);
  transition: opacity 320ms ${Z}, transform 320ms ${Z};
`,ec=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: ${X.bodyFg};
  max-width: 52ch;
`,tc=m.span`
  display: inline-block;
  width: 1.5px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: ${X.link};
  animation: ${Ls} 0.9s step-end infinite;
`,Q=m.div`
  height: 12px;
  border-radius: 4px;
  width: ${({$w:e})=>e||`100%`};
  background: linear-gradient(90deg, #eef0f2 25%, #f7f8f9 50%, #eef0f2 75%);
  background-size: 200% 100%;
  animation: ${Rs} 1.2s linear infinite;
`,nc=m.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border: 1px solid ${X.subtleBorder};
  border-radius: 10px;
  background: ${Y.white};
  animation: ${zs} 0.4s ${Z} both;
  animation-delay: ${({$delay:e=0})=>e}ms;
`,rc=m.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: ${({$done:e})=>e?X.successBg:X.chipBg};
  color: ${({$done:e})=>e?X.success:X.titleFg};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
    ${({$done:e})=>e&&u`
        animation: ${Bs} 0.42s ${Ns} both;
      `}
  }
`,ic=m.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,ac=m.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: ${X.titleFg};
`,oc=m.span`
  font-size: 12px;
  line-height: 16px;
  color: ${X.bodyFg};
`,sc=m.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`,cc=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border-radius: 10px;
  background: ${X.ticketBg};
  border: 1px solid ${X.subtleBorder};
`,lc=m.span`
  font-size: 15px;
  font-weight: 600;
  color: ${X.titleFg};
`,uc=m.span`
  font-size: 12px;
  color: ${X.bodyFg};
`,dc=m.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid ${X.border};
  border-radius: 10px;
  background: ${Y.white};
`,fc=m.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${X.accent};

  svg {
    width: 14px;
    height: 14px;
  }
`,pc=m.div`
  display: flex;
  align-items: center;
  gap: 14px;
`,mc=m.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${X.agentDark};
  color: ${Y.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 22px;
    height: 22px;
  }
`,hc=m.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,gc=m.ul`
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,_c=m.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  color: ${({$on:e})=>e?X.titleFg:X.bodyFg};
  opacity: ${({$visible:e})=>e?1:.35};
  transition: opacity 280ms ${Z}, color 280ms ${Z};
`,vc=m.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1.5px solid ${({$on:e})=>e?X.success:X.border};
  background: ${({$on:e})=>e?X.successBg:`transparent`};
  color: ${X.success};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 11px;
    height: 11px;
    animation: ${({$on:e})=>e?Bs:`none`} 0.4s ${Ns} both;
  }
`,yc=m.div`
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 720px) {
    order: 2;
  }
`,bc=m.div`
  flex: 1;
  min-height: 0;
  padding: 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 24px rgba(12, 12, 13, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: ${Ws} 0.45s ${Z} both;
`,xc=m.p`
  margin: 0;
  font-size: 16px;
  line-height: 22px;
  font-weight: 600;
  color: ${X.titleFg};
`,Sc=m.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${X.bodyFg};
`,Cc=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 6px;
`,wc=m.span`
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: ${X.headerBg};
  color: ${Y.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
`,Tc=m.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
`,Ec=m.span`
  font-size: 13px;
  font-weight: 600;
  color: ${X.titleFg};
`,Dc=m.section`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  border-radius: 12px;
  background: ${X.valuePanelBg};
  border: 1px solid ${X.successBorder};
  box-shadow: 0 10px 20px rgba(12, 12, 13, 0.1);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: ${Vs} 0.45s ${Z} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Oc=m.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`,kc=m.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Ac=m.p`
  margin: 0;
  font-size: 14px;
  line-height: 18px;
  font-weight: 600;
  color: ${X.titleFg};
`,jc=m.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  padding: 0 8px;
  border-radius: 99px;
  background: ${X.success};
  color: ${Y.white};
  font-size: 12px;
  font-weight: 700;
  animation: ${Us} 0.45s ${Ns} both;
`,Mc=m.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Nc=m.li`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  background: ${Y.white};
  border: 1px solid ${X.subtleBorder};
  animation:
    ${zs} 0.4s ${Z} both,
    ${Hs} 0.7s ${Z} both;
  animation-delay: ${({$delay:e=0})=>e}ms, ${({$delay:e=0})=>e}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Pc=m.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: ${X.successBg};
  color: ${X.success};
  flex-shrink: 0;

  svg {
    width: 14px;
    height: 14px;
    animation: ${Bs} 0.45s ${Ns} both;
  }
`,Fc=m.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Ic=m.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${X.titleFg};
`,Lc=m.span`
  font-size: 11px;
  line-height: 14px;
  color: ${X.bodyFg};
`;function Rc(e,t,n){let[r,i]=(0,M.useState)(``);return(0,M.useEffect)(()=>{if(!t){i(``);return}if(typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){i(e);return}i(``);let r=performance.now(),a,o=t=>{let s=Math.min(1,(t-r)/n),c=Math.floor(s*e.length);i(e.slice(0,c)),s<1&&(a=requestAnimationFrame(o))};return a=requestAnimationFrame(o),()=>cancelAnimationFrame(a)},[t,e,n]),r}function zc({profile:e,active:t,durationMs:n}){let[r,i]=(0,M.useState)(!1),a=Rc(e.overviewBody,t,Math.max(1200,n*.7));return(0,M.useEffect)(()=>{if(!t){i(!1);return}let e=setTimeout(()=>i(!0),280);return()=>clearTimeout(e)},[t]),(0,N.jsxs)(Gs,{children:[(0,N.jsxs)(Ks,{children:[(0,N.jsxs)(qs,{children:[(0,N.jsx)(ae,{"aria-hidden":`true`}),`Overview article`]}),(0,N.jsxs)(Js,{children:[(0,N.jsx)(Ys,{"aria-hidden":`true`}),`Writing now`]})]}),(0,N.jsxs)(Xs,{children:[(0,N.jsx)(Zs,{children:e.overviewTitle}),(0,N.jsx)(Qs,{children:e.sources.map(e=>(0,N.jsx)($s,{$on:r,children:e},e))}),a?(0,N.jsxs)(ec,{children:[a,a.length<e.overviewBody.length?(0,N.jsx)(tc,{"aria-hidden":`true`}):null]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Q,{$w:`100%`}),(0,N.jsx)(Q,{$w:`92%`}),(0,N.jsx)(Q,{$w:`78%`}),(0,N.jsx)(Q,{$w:`64%`})]})]})]})}function Bc({profile:e,active:t,durationMs:n}){let[r,i]=(0,M.useState)(0),a=e.articles;return(0,M.useEffect)(()=>{if(!t){i(0);return}let e=a.map((e,t)=>setTimeout(()=>i(t+1),Math.round((t+1)/a.length*n*.85)));return()=>e.forEach(clearTimeout)},[t,n,a]),(0,N.jsxs)(Gs,{children:[(0,N.jsxs)(Ks,{children:[(0,N.jsxs)(qs,{children:[(0,N.jsx)(Ve,{"aria-hidden":`true`}),`Knowledge`]}),(0,N.jsxs)(Js,{children:[(0,N.jsx)(Ys,{"aria-hidden":`true`}),`Publishing`]})]}),(0,N.jsxs)(Xs,{children:[a.slice(0,r).map(e=>(0,N.jsxs)(nc,{$delay:40,children:[(0,N.jsx)(rc,{$done:!0,children:(0,N.jsx)(h,{"aria-hidden":`true`})}),(0,N.jsxs)(ic,{children:[(0,N.jsx)(ac,{children:e.title}),(0,N.jsx)(oc,{children:e.sub})]})]},e.title)),r<a.length?(0,N.jsxs)(nc,{$delay:0,style:{opacity:.55},children:[(0,N.jsx)(rc,{children:(0,N.jsx)(Ve,{"aria-hidden":`true`})}),(0,N.jsxs)(ic,{children:[(0,N.jsx)(Q,{$w:`70%`}),(0,N.jsx)(Q,{$w:`48%`})]})]}):null]})]})}function Vc({profile:e,active:t,durationMs:n}){let r=Rc(e.ticketReply,t,Math.max(1200,n*.75));return(0,N.jsxs)(Gs,{children:[(0,N.jsxs)(Ks,{children:[(0,N.jsxs)(qs,{children:[(0,N.jsx)(ee,{"aria-hidden":`true`}),`First ticket`]}),(0,N.jsxs)(Js,{children:[(0,N.jsx)(Ys,{"aria-hidden":`true`}),`Customizing`]})]}),(0,N.jsx)(Xs,{children:(0,N.jsxs)(sc,{children:[(0,N.jsxs)(cc,{children:[(0,N.jsx)(lc,{children:e.ticketSubject}),(0,N.jsx)(uc,{children:e.ticketFrom})]}),(0,N.jsxs)(dc,{children:[(0,N.jsxs)(fc,{children:[(0,N.jsx)(He,{"aria-hidden":`true`}),`Suggested reply`]}),r?(0,N.jsxs)(ec,{children:[r,r.length<e.ticketReply.length?(0,N.jsx)(tc,{"aria-hidden":`true`}):null]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Q,{$w:`100%`}),(0,N.jsx)(Q,{$w:`88%`}),(0,N.jsx)(Q,{$w:`64%`})]})]})]})})]})}function Hc({profile:e,active:t,durationMs:n}){let[r,i]=(0,M.useState)(0),a=e.intents;return(0,M.useEffect)(()=>{if(!t){i(0);return}let e=a.map((e,t)=>setTimeout(()=>i(t+1),Math.round((t+1)/a.length*n*.85)));return()=>e.forEach(clearTimeout)},[t,n,a]),(0,N.jsxs)(Gs,{children:[(0,N.jsxs)(Ks,{children:[(0,N.jsxs)(qs,{children:[(0,N.jsx)(Be,{"aria-hidden":`true`}),`AI agent`]}),(0,N.jsxs)(Js,{children:[(0,N.jsx)(Ys,{"aria-hidden":`true`}),`Configuring`]})]}),(0,N.jsxs)(Xs,{children:[(0,N.jsxs)(pc,{children:[(0,N.jsx)(mc,{"aria-hidden":`true`,children:(0,N.jsx)(Be,{})}),(0,N.jsxs)(hc,{children:[(0,N.jsx)(ac,{children:e.agentName}),(0,N.jsx)(oc,{children:`Friendly · ready to help`})]})]}),(0,N.jsx)(gc,{children:a.map((e,t)=>{let n=t<r;return(0,N.jsxs)(_c,{$on:n,$visible:!0,children:[(0,N.jsx)(vc,{$on:n,"aria-hidden":`true`,children:n?(0,N.jsx)(h,{}):null}),e]},e)})})]})]})}var Uc=[{title:`Turning your site into an overview`,body:`We draft a welcome article from your pages.`},{title:`Growing your knowledge base`,body:`Policies, hours, and how-tos become draft articles.`},{title:`A first ticket that sounds like you`,body:`Sample replies use your product language.`},{title:`An AI agent for your customers`,body:`Intents start from what we found on your site.`}];function Wc(e){return[{key:`overview`,title:`Overview article`,detail:`Welcome page drafted`},{key:`articles`,title:`${e.articles.length} knowledge articles`,detail:`Policies and how-tos drafted`},{key:`ticket`,title:`First ticket`,detail:`Sample conversation customized`},{key:`agent`,title:`AI agent`,detail:`Intents configured from your content`}]}function Gc({items:e,showRecap:t}){if(!e.length)return null;let n=t?e:[e[e.length-1]];return(0,N.jsxs)(Dc,{"aria-label":t?`Everything ready for you`:`Latest item ready`,children:[(0,N.jsxs)(Oc,{children:[(0,N.jsx)(kc,{children:(0,N.jsx)(Ac,{children:t?`Ready for you`:`Just ready`})}),e.length>1?(0,N.jsx)(jc,{"aria-label":`${e.length} ready`,children:e.length},e.length):null]}),(0,N.jsx)(Mc,{children:n.map((e,t)=>(0,N.jsxs)(Nc,{$delay:t*70,children:[(0,N.jsx)(Pc,{"aria-hidden":`true`,children:(0,N.jsx)(h,{})}),(0,N.jsxs)(Fc,{children:[(0,N.jsx)(Ic,{children:e.title}),(0,N.jsx)(Lc,{children:e.detail})]})]},e.key))})]})}function Kc({profile:e,activeIndex:t}){let n=Uc[Math.max(0,t)]||Uc[0],r=e.brand.trim().charAt(0).toUpperCase()||`Z`;return(0,N.jsxs)(bc,{children:[(0,N.jsx)(xc,{children:n.title}),(0,N.jsx)(Sc,{children:n.body}),(0,N.jsxs)(Cc,{children:[(0,N.jsx)(wc,{"aria-hidden":`true`,children:r}),(0,N.jsx)(Tc,{children:(0,N.jsx)(Ec,{children:e.brand})})]})]},t)}function qc({activeIndex:e=-1,statuses:t=[],durationMs:n=3e3,websiteUrl:r=`joescoffee.com`}){let i=(0,M.useMemo)(()=>Ms(r),[r]),a=(0,M.useMemo)(()=>Wc(i),[i]),o=e>=0?t[e]:`hidden`,s=o===`done`,c=a.filter((n,r)=>t[r]===`done`&&r<Math.max(e,0)),l=e===3,u=l?a.filter((e,n)=>n<3?t[n]===`done`:t[3]===`done`):c,d=null;return e===0&&(d=(0,N.jsx)(zc,{profile:i,active:o===`loading`||s,durationMs:n})),e===1&&(d=(0,N.jsx)(Bc,{profile:i,active:o===`loading`||s,durationMs:n})),e===2&&(d=(0,N.jsx)(Vc,{profile:i,active:o===`loading`||s,durationMs:n})),e===3&&(d=(0,N.jsx)(Hc,{profile:i,active:o===`loading`||s,durationMs:n})),(0,N.jsx)(Ps,{$done:s,"aria-label":`Work being created for ${i.brand}`,children:(0,N.jsxs)(Fs,{children:[d||(0,N.jsx)(`div`,{}),(0,N.jsxs)(yc,{children:[l?null:(0,N.jsx)(Kc,{profile:i,activeIndex:Math.max(0,e)}),(0,N.jsx)(Gc,{items:u,showRecap:l})]})]})})}var Jc=de,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Yc=[{label:`Finding the best content to create an overview article`,short:`Overview`,visual:`overview`},{label:`Generating additional knowledge center articles`,short:`Knowledge`,visual:`articles`},{label:`Customizing your first ticket experience`,short:`Ticket`,visual:`ticket`},{label:`Configuring your first AI agent`,short:`AI agent`,visual:`agent`}],Xc={normal:{initialDelay:300,revealStagger:3600,spin:3200,hold:800},reduced:{initialDelay:20,revealStagger:70,spin:90,hold:150}},Zc=v`
  from { opacity: 0; }
  to { opacity: 1; }
`,Qc=v`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,$c=m.div`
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
  animation: ${Zc} 0.24s ease-out both;

  /* Phone: sit the sheet near the bottom so the actions are in thumb reach,
     with a 5% gap above the screen edge (or the home indicator, if taller). */
  @media (max-width: 860px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,el=m.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Jc.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Qc} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,tl=m.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,nl=m.div`
  display: flex;
  flex-shrink: 0;
  padding: 28px 40px 0;

  @media (max-width: 480px) {
    padding: 20px 20px 0;
  }
`,rl=m.div`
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
`,il=m.span`
  display: inline-flex;
  color: ${$.logoFg};

  svg {
    width: 45px;
    height: 45px;
  }
`,al=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,ol=m.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,sl=m.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,cl=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,ll=m.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,ul=m.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${Jc.white};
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
`,dl=m.button`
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
`,fl=m.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,pl=m.button`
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
`,ml=m.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${Jc.white};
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
`,hl=m.div`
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
`,gl=m.div`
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
`,_l=m(gl)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,vl=m.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,yl=m.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 960px;
  min-height: 560px;
  max-height: min(780px, calc(100dvh - 40px));
  box-sizing: border-box;
  background: ${Jc.white};
  border-radius: 16px;
  box-shadow: 0 24px 40px rgba(10, 13, 14, 0.18);
  overflow: hidden;
  animation: ${({$exiting:e})=>e?`none`:u`${Qc} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both`};
  opacity: ${({$exiting:e})=>+!e};
  transform: ${({$exiting:e})=>e?`translateY(10px) scale(0.985)`:`none`};
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: ${({$exiting:e})=>e?`none`:`auto`};

  @media (max-width: 860px) {
    max-width: 600px;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,bl=m.header`
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px 10px;
  border-bottom: 1px solid ${$.footerBorder};
  background: ${Jc.white};
`,xl=m.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
`,Sl=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Cl=m.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${$.titleFg};
`,wl=m.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`,Tl=m.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: #eef5fb;
  color: ${$.linkFg};
  font-size: 12px;
  font-weight: 600;
`,El=m.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: 99px;
  background: #f3f4f4;
  color: ${$.titleFg};
  font-size: 12px;
  font-weight: 600;
`,Dl=m.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
`,Ol=m.div`
  flex-shrink: 0;
  display: flex;
  gap: 5px;
  padding: 0 20px 12px;
`,kl=m.span`
  flex: 1;
  height: 3px;
  border-radius: 99px;
  background: ${({$state:e})=>e===`done`||e===`loading`?$.successFg:`#e8eaec`};
  opacity: ${({$state:e})=>e===`loading`?.55:1};
  transition: background-color 280ms ease, opacity 280ms ease;
`;function Al({onComplete:e,websiteUrl:t}){let n=Yc,r=(0,M.useMemo)(()=>Ms(t),[t]),[i,a]=(0,M.useState)(()=>n.map(()=>`hidden`)),[o,s]=(0,M.useState)(!1),c=(0,M.useRef)(e);(0,M.useEffect)(()=>{c.current=e}),(0,M.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:t,revealStagger:r,spin:i,hold:o}=e?Xc.reduced:Xc.normal;a(n.map(()=>`hidden`));let l=[];n.forEach((e,n)=>{let o=t+n*r;l.push(setTimeout(()=>{a(e=>{let t=[...e];return t[n]=`loading`,t})},o)),l.push(setTimeout(()=>{a(e=>{let t=[...e];return t[n]=`done`,t})},o+i))});let u=t+(n.length-1)*r+i,d=e?0:o;return l.push(setTimeout(()=>{s(!0)},u)),l.push(setTimeout(()=>{c.current?.()},u+d)),()=>l.forEach(clearTimeout)},[]);let l=i.reduce((e,t,n)=>t===`hidden`?e:n,-1),u=Math.max(1,l+1);return(0,N.jsxs)(yl,{role:`dialog`,"aria-labelledby":`trial-loading-title`,"aria-busy":`true`,$exiting:o,children:[(0,N.jsxs)(bl,{children:[(0,N.jsxs)(xl,{children:[(0,N.jsx)(il,{"aria-hidden":`true`,children:(0,N.jsx)(ze,{})}),(0,N.jsxs)(Sl,{children:[(0,N.jsxs)(Cl,{id:`trial-loading-title`,children:[`Building a trial for `,r.brand]}),(0,N.jsx)(wl,{children:(0,N.jsx)(Tl,{children:r.host})})]})]}),(0,N.jsxs)(El,{"aria-label":`Step ${u} of ${n.length}`,children:[u,` of `,n.length]})]}),(0,N.jsx)(Ol,{"aria-hidden":`true`,children:n.map((e,t)=>(0,N.jsx)(kl,{$state:i[t]},e.short))}),(0,N.jsx)(Dl,{children:(0,N.jsx)(qc,{activeIndex:l,statuses:i,durationMs:Xc.normal.spin,websiteUrl:t})})]})}function jl({onComplete:e,onSkip:t}){let[n,r]=(0,M.useState)(`joescoffee.com`),[i,a]=(0,M.useState)(`welcome`),o=()=>{n.trim()&&a(`loading`)};return i===`loading`?(0,We.createPortal)((0,N.jsx)($c,{children:(0,N.jsx)(Al,{onComplete:e,websiteUrl:n})}),document.body):(0,We.createPortal)((0,N.jsx)($c,{children:(0,N.jsxs)(el,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,N.jsxs)(tl,{children:[(0,N.jsx)(nl,{children:(0,N.jsx)(il,{"aria-hidden":`true`,children:(0,N.jsx)(ze,{})})}),(0,N.jsxs)(rl,{children:[(0,N.jsxs)(al,{children:[(0,N.jsx)(ol,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,N.jsx)(_l,{children:(0,N.jsx)(vl,{src:Oe,alt:`Two people smiling while looking at a phone together`})}),(0,N.jsx)(sl,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,N.jsxs)(cl,{children:[(0,N.jsx)(ll,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,N.jsx)(ul,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),o())},autoFocus:!0}),(0,N.jsx)(dl,{type:`button`,children:`Add content manually`})]})]}),(0,N.jsxs)(fl,{children:[(0,N.jsx)(pl,{type:`button`,onClick:t,children:`Skip`}),(0,N.jsx)(ml,{type:`button`,onClick:o,children:`Next`})]})]}),(0,N.jsx)(hl,{children:(0,N.jsx)(gl,{children:(0,N.jsx)(vl,{src:Oe,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Ml={...r,borderRadii:{...r.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Nl(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Pl=x`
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
`,Fl=m.a`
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
`,Il=m.div`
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
`,Ll=m.header`
  flex-shrink: 0;
  max-width: 100%;
`,Rl=m.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,zl=m.nav`
  display: flex;
  flex-shrink: 0;
`,Bl=m.main`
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
  }
`;function Vl(){let e=new URLSearchParams(window.location.search).get(`modal`),[t,n]=(0,M.useState)(0),[r,i]=(0,M.useState)(`admin-center`),[a,o]=(0,M.useState)(!1),[s,c]=(0,M.useState)(e===`ask-agent`?`launchpad`:`welcome`),[l,u]=(0,M.useState)(0),[d,f]=(0,M.useState)(!1),[p,m]=(0,M.useState)(0),[h,g]=(0,M.useState)(null),[_,v]=(0,M.useState)(!0),[y,b]=(0,M.useState)(!1),x=(0,M.useRef)(null),ee=(0,M.useRef)(null),S=e=>{i(e),n(0),o(!1)},C=()=>{f(!1),c(`launchpad`),u(e=>e+1)},w=()=>{c(`launchpad`),f(!0)},T=()=>{f(!1)},E=()=>{m(e=>e+1),v(!1),b(!0)};(0,M.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=ee.current;if(!e||!t||Nl()){f(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();g({source:n,target:r}),f(!1)},[y]);let D=(0,M.useCallback)(()=>{g(null),v(!0)},[]);return(0,N.jsxs)(De,{theme:Ml,children:[(0,N.jsx)(Pl,{}),(0,N.jsxs)(Il,{children:[(0,N.jsx)(Fl,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,N.jsx)(Ll,{children:(0,N.jsx)(ie,{currentProduct:r,onProductChange:S})}),(0,N.jsxs)(Rl,{children:[(0,N.jsxs)(zl,{"aria-label":`Admin Center`,children:[(0,N.jsx)(re,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,N.jsx)(me,{}),r===`ai-agents`&&a&&(0,N.jsx)(we,{})]}),(0,N.jsx)(Bl,{id:`launchpad-main`,tabIndex:-1,children:(()=>{switch(s){case`welcome`:return(0,N.jsx)(jl,{onComplete:w,onSkip:C},l);case`post-trial`:return(0,N.jsx)(Os,{},l);default:return(0,N.jsx)(Yo,{dropInKey:p,topSectionReady:_,firstSlotRef:ee,welcomeActive:d,initialModal:e},l)}})()})]}),d&&(0,N.jsx)(gi,{onClose:T,onComplete:E,cardRef:x,doneCard:Jo,doneWidth:732}),h&&(0,N.jsx)(xe,{source:h.source,target:h.target,onDone:D,children:(0,N.jsx)(Jo,{})})]})]})}(0,Ue.createRoot)(document.getElementById(`root`)).render((0,N.jsx)(M.StrictMode,{children:(0,N.jsx)(Vl,{})}));