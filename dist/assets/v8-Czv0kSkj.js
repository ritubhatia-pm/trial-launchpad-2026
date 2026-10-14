import{A as e,C as t,D as n,O as r,S as i,a,v as o,w as s,x as c,y as l}from"./StyledButton-DxG7bmeN.js";import{i as u,t as d}from"./PrototypeToolsGate-TZPBTsuD.js";import{t as f}from"./ThemeProvider-xYsijWip.js";import{$ as p,A as m,B as h,C as g,D as _,E as v,F as y,G as b,H as x,I as S,L as C,M as w,N as T,O as ee,P as E,R as D,S as O,T as te,U as k,V as A,W as j,Z as M,a as ne,at as re,c as ie,ct as ae,d as oe,et as se,f as ce,it as le,j as ue,k as de,l as fe,lt as pe,nt as me,o as he,ot as ge,r as _e,rt as ve,s as ye,st as be,t as xe,tt as Se,u as Ce,ut as we,w as Te,z as N}from"./LaunchpadMainContent-BggdCSsD.js";import{t as Ee}from"./check-double-stroke-DerRfW7D.js";import{t as De}from"./trial-welcome-hero-BCnuSsLZ.js";import{o as Oe}from"./prototypeCatalog-DzbCuSpF.js";import{a as ke,i as Ae,n as je,o as Me,r as Ne,s as Pe,t as Fe}from"./v2-launchpad-illustration-BCBFY068.js";import{t as Ie}from"./v5-idle-visual-DkYGowGR.js";import{n as Le,t as Re}from"./v6-ai-glow-open-BvWGDslq.js";import{t as ze}from"./zendesk-stroke-DtQ_myAs.js";var Be=u(),P=e(r(),1),Ve=e(n(),1),F=a(),I=l,L={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},He=c`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Ue=c`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,We=c`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ge=c`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Ke=c`
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,qe=s.div`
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
  animation: ${({$closing:e,$instant:n,$slowEnter:r})=>e?t`
          ${Ue} 0.24s ease-in both
        `:n?`none`:r?t`
              ${He} 0.7s ease-out both
            `:t`
              ${He} 0.24s ease-out both
            `};

  @media (max-width: 768px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Je=s.div`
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
  animation: ${({$closing:e,$slowEnter:n})=>e?t`
          ${Ge} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:n?t`
            ${Ke} 0.85s cubic-bezier(0.22, 1, 0.36, 1) both
          `:t`
            ${We} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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

  ${({$fill:e})=>e&&t`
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
`,Ye=240;function z({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1,slowEnter:o=!1,fill:s=!1}){let[c,l]=(0,P.useState)(!1),u=e=>{let r=e===`complete`;l(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Ye),!0))};return(0,P.useEffect)(()=>{let e=e=>{e.key===`Escape`&&u()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Ve.createPortal)((0,F.jsx)(qe,{$closing:c,$instant:a,$slowEnter:o,onMouseDown:u,children:(0,F.jsx)(Je,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:c,$slowEnter:o,$fill:s,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(u):r})}),document.body)}var B=s.p`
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
`,Xe=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${L.headerBg};
  border-bottom: 1px solid ${L.cardBorder};
`,Ze=s.div`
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
`,Qe=s.p`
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
`,$e=s.button`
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
`,et=s.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,tt=s.span`
  @media (max-width: 640px) {
    display: none;
  }
`,nt=s.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,rt=s.button`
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
`,it=s(rt)`
  border: none;
  background: transparent;
  color: ${L.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,at=s(rt)`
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
`;var ot=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.grey[900]};
`,st=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,ct=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${L.cardBorder};
  border-radius: 4px;
  background: ${I.white};
`,lt=s.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,ut=s(C)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${L.successGreen};
`,dt=s.button`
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
`,ft=s.button`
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
`,pt=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function mt(){return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(ot,{children:`Start URLs`}),pt.map((e,t)=>(0,F.jsxs)(st,{children:[(0,F.jsxs)(ct,{children:[(0,F.jsx)(lt,{children:e}),(0,F.jsx)(ut,{"aria-label":`Valid`})]}),(0,F.jsx)(dt,{type:`button`,"aria-label":`Remove URL`,children:(0,F.jsx)(N,{})})]},t)),(0,F.jsxs)(ft,{type:`button`,children:[(0,F.jsx)(D,{}),`Add URL`]})]})}var ht=s.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,gt=s.div`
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
`,_t=s.div`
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
`,vt=s.span`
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
`,yt=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,bt=s.button`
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
`,xt=s.span`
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
`,St=s.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,Ct=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,wt=s.div`
  display: flex;
  flex-direction: column;
`,Tt=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${L.primaryFg};
  border-top: 1px solid ${L.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${I.white};
  overflow: hidden;
`,Et=s.div`
  box-sizing: border-box;
  max-height: ${({$height:e})=>e?`none`:`220px`};
  height: ${({$height:e})=>e?`${e}px`:`auto`};
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,Dt=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Ot=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,kt=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,At=s.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,jt=s.span`
  font-size: 12px;
  line-height: 16px;
  color: ${L.statusFg};
`,Mt=s.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${I.white};
  border: 1px solid ${L.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,Nt=s.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,Pt=s.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?L.titleFg:L.bodyFg};
`;s.div`
  height: 20px;
`;var Ft=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${L.headerBg};
  border-top: 1px solid ${L.subtleBorder};
`,It=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Lt=s.button`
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
`,Rt=s(Lt)`
  border: 1px solid ${L.dangerFg};
  background: transparent;
  color: ${L.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,zt=s(Lt)`
  border: none;
  background: transparent;
  color: ${L.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Bt=s(Lt)`
  border: none;
  background: ${L.successBg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`,Vt=s.input`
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
`,Ht=s.textarea`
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
`,Ut=c`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,Wt=c`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,Gt=s.div`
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
          ${Wt} 0.22s ease-in both
        `:t`
          ${Ut} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Kt=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?L.successBg:I.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,qt=s.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?L.successBg:L.emphasisFg};
`,Jt=s.button`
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
`,Yt=3200,Xt=220;function Zt({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,P.useState)(!1),a=e===`published`;return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),Yt);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,Xt);return()=>window.clearTimeout(e)},[r,t]),(0,F.jsxs)(Gt,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,F.jsx)(Kt,{$published:a,children:a?(0,F.jsx)(S,{}):(0,F.jsx)(y,{})}),(0,F.jsx)(qt,{$published:a,children:a?`Article published`:n}),(0,F.jsx)(Jt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,F.jsx)(N,{})})]})}var Qt=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,$t=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,en=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,tn=s.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?t`
          ${en} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:t`
          ${$t} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,nn=s.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${L.bodyFg};
  text-align: center;
`,rn=[{id:`a1`,title:`When can I visit in person?`,body:Qt,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],an={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function on(e,t){let n=rn.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...an,published:!0}:{...an},...n]:n}function sn(e,t){return t===`knowledge`?`a1`:e?an.id:`a1`}function cn(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function ln(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function un({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let i=(0,P.useRef)(on(n,r)),[a,o]=(0,P.useState)(i.current),[s,c]=(0,P.useState)(sn(n,r)),[l,u]=(0,P.useState)(`next`),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(!1),[g,_]=(0,P.useState)(null),[v,y]=(0,P.useState)(0),b=(0,P.useRef)(null),x=(0,P.useRef)(null),S=(0,P.useRef)(null),C=(0,P.useCallback)(()=>f(null),[]),w=(0,P.useRef)(!1),T=(0,P.useRef)(null),ee=(0,P.useRef)(null);(0,P.useEffect)(()=>{if(w.current||!(a.length===0||a.every(e=>e.published)))return;w.current=!0,T.current={published:a.filter(e=>e.published).length,deleted:i.current.length-a.length};let e=window.setTimeout(()=>ee.current?.(`complete`),900);return()=>window.clearTimeout(e)},[a]);let E=a.findIndex(e=>e.id===s),D=a[E]||a[0],O=e=>{let t=a.findIndex(t=>t.id===e);t===-1||e===s||(u(t>E?`next`:`prev`),m(!1),c(e))},te=e=>o(t=>t.map(t=>t.id===s?{...t,...e}:t)),k=()=>{o(e=>e.map(e=>e.id===s?{...e,published:!0}:e)),f(`published`);let e=[...a.slice(E+1),...a.slice(0,E)].find(e=>e.id!==s&&!e.published);if(e){let t=a.findIndex(t=>t.id===e.id);u(t>E?`next`:`prev`),m(!1),c(e.id)}},A=()=>{if(D?.type===`crawler`)return;f(`deleted`),m(!1);let e=a[E+1]||a[E-1]||null;u(a[E+1]?`next`:`prev`),o(e=>e.filter(e=>e.id!==s)),e&&c(e.id)},j=r===`knowledge`;(0,P.useEffect)(()=>{if(!j)return;let e=b.current;if(!e)return;let t=e.clientHeight,n=new ResizeObserver(()=>{let n=e.clientHeight;Math.abs(n-t)<1||(t=n,y(e=>e+1))});return n.observe(e),()=>n.disconnect()},[j]),(0,P.useLayoutEffect)(()=>{if(!j)return;let e=b.current;if(!e)return;let t=[...e.querySelectorAll(`[data-accordion-item]`)],n=t.findIndex(e=>e.dataset.articleId===s),r=t[n],i=r?.querySelector(`[data-article-body]`);if(!r||!i||n<0)return;let a=n>0?t[n-1]:null,o=n<t.length-1?t[n+1]:null,c=e.querySelector(`[data-accordion-list]`),l=c&&parseFloat(getComputedStyle(c).rowGap)||0,u=e.closest(`[role="dialog"]`)?.querySelector(`[aria-label="Close"]`),d=e.getBoundingClientRect().top,f=u?Math.max(16,Math.round(u.getBoundingClientRect().bottom-d+8)):16,p=r.getBoundingClientRect().height-i.getBoundingClientRect().height,m=a?a.getBoundingClientRect().height:0,h=o?o.getBoundingClientRect().height:0,g;if(a){let t=l+(o?l:0);g=e.clientHeight-f-16-m-h-t-p}else{let t=r.getBoundingClientRect().top-d+e.scrollTop,n=o?l:0;g=e.clientHeight-16-t-h-n-p}let v=Math.max(120,Math.round(g));i.style.height=`${v}px`,i.style.maxHeight=`none`,_(e=>e===v?e:v);let y=x.current!==null&&x.current!==s;y&&(S.current=null),x.current=s;let C=0;if(a){let t=a.getBoundingClientRect().top-e.getBoundingClientRect().top;C=Math.max(0,Math.round(e.scrollTop+t-f))}if(Math.abs(e.scrollTop-C)<2||!y&&S.current===C)return;S.current=C;let w=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:C,behavior:y&&!w?`smooth`:`auto`})},[j,s,v]);let ne=j?h:se,re=j?a.filter(e=>e.type!==`crawler`):a,ie=(e,{accordion:t=!1}={})=>(0,F.jsxs)(bt,{type:`button`,$selected:e.id===s,$compactGap:j,$wide:t,$accordion:t,"aria-expanded":t?e.id===s:void 0,onClick:()=>O(e.id),children:[(0,F.jsx)(Ze,{$bg:e.type===`crawler`?L.azureBg:L.greyIconBg,children:e.type===`crawler`?(0,F.jsx)(Se,{}):(0,F.jsx)(ne,{})}),(0,F.jsxs)(Dt,{children:[(0,F.jsx)(Ot,{children:e.title}),(0,F.jsxs)(kt,{children:[(0,F.jsx)(At,{$published:ln(e,r)}),(0,F.jsx)(jt,{children:cn(e,r)})]})]}),t&&(0,F.jsx)(xt,{$open:e.id===s,"aria-hidden":`true`,children:(0,F.jsx)(me,{})})]},e.id);return(0,F.jsx)(z,{width:j?640:1024,fill:j,onClose:e,onComplete:()=>t?.(T.current),labelledBy:`review-articles-title`,children:e=>(ee.current=e,(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),j?(0,F.jsxs)(St,{ref:b,children:[(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,F.jsx)(B,{id:`review-articles-title`,children:`Review knowledge`}),(0,F.jsx)(V,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,F.jsx)(Ct,{"data-accordion-list":!0,children:re.map(e=>{let t=e.id===s;return(0,F.jsxs)(wt,{"data-accordion-item":!0,"data-article-id":e.id,children:[ie(e,{accordion:!0}),t&&(0,F.jsxs)(Tt,{children:[(0,F.jsx)(Et,{"data-article-body":!0,$height:g,children:e.type===`crawler`?(0,F.jsx)(mt,{}):(0,F.jsx)(Pt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,F.jsxs)(Ft,{children:[(0,F.jsx)(Rt,{type:`button`,onClick:A,children:`Archive`}),(0,F.jsx)(It,{children:(0,F.jsx)(Bt,{type:`button`,onClick:k,children:`Publish`})})]}),d&&(0,F.jsx)(Zt,{variant:d,removedLabel:`Article archived`,onDismiss:C},`${d}-${s}`)]})]},e.id)})})]}):(0,F.jsxs)(ht,{children:[(0,F.jsxs)(gt,{children:[(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,F.jsx)(B,{id:`review-articles-title`,children:j?`Review knowledge`:`Review articles`}),(0,F.jsx)(V,{children:j?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,F.jsx)(yt,{children:a.map(e=>ie(e))})]}),(0,F.jsxs)(_t,{children:[(0,F.jsx)(vt,{children:D?.type===`crawler`?`Crawler content`:`Article content`}),(0,F.jsxs)(Mt,{children:[D?(0,F.jsx)(tn,{$direction:l,children:D.type===`crawler`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Xe,{children:[(0,F.jsx)(Ze,{$bg:L.azureBg,$size:40,$icon:16,children:(0,F.jsx)(Se,{})}),(0,F.jsx)(Qe,{children:D.title})]}),(0,F.jsx)(Nt,{children:(0,F.jsx)(mt,{})}),(0,F.jsx)(Ft,{children:(0,F.jsx)(It,{style:{marginLeft:`auto`},children:(0,F.jsx)(Bt,{type:`button`,onClick:k,children:`Done`})})})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Xe,{children:[(0,F.jsx)(Ze,{$bg:L.azureBg,$size:40,$icon:16,children:(0,F.jsx)(ne,{})}),!j&&p?(0,F.jsx)(Vt,{"aria-label":`Article title`,value:D.title,onChange:e=>te({title:e.target.value})}):(0,F.jsx)(Qe,{children:D.title})]}),(0,F.jsx)(Nt,{children:!j&&p?(0,F.jsx)(Ht,{"aria-label":`Article body`,value:D.body,onChange:e=>te({body:e.target.value})}):(0,F.jsx)(Pt,{style:{whiteSpace:`pre-wrap`},children:D.body})}),(0,F.jsxs)(Ft,{children:[(0,F.jsx)(Rt,{type:`button`,onClick:A,children:j?`Archive`:`Delete`}),(0,F.jsxs)(It,{children:[!j&&(0,F.jsx)(zt,{type:`button`,onClick:()=>m(e=>!e),children:p?`Done`:`Edit`}),(0,F.jsx)(Bt,{type:`button`,onClick:k,children:`Publish`})]})]})]})},s):(0,F.jsx)(nn,{children:`All articles reviewed.`}),d&&(0,F.jsx)(Zt,{variant:d,removedLabel:j?`Article archived`:`Article deleted`,onDismiss:C},`${d}-${s}`)]})]})]}),(0,F.jsx)(W,{$singleRow:j,children:j?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($e,{type:`button`,onClick:e,children:`Close`}),(0,F.jsxs)(et,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,F.jsx)(tt,{children:`Edit in Knowledge admin`}),(0,F.jsx)(nt,{children:`Edit`}),(0,F.jsx)(M,{})]}),(0,F.jsxs)(H,{type:`button`,onClick:e,children:[(0,F.jsx)(tt,{children:`Test your AI agent again`}),(0,F.jsx)(nt,{children:`Test AI agent`})]})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,F.jsx)(M,{})]}),(0,F.jsx)(H,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var dn=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${L.blueBg};
  border-bottom: 1px solid ${L.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,fn=s.div`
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
`,pn=c`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,mn=c`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,hn=40,gn=320,_n=90,vn=s.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${pn} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${hn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,yn=s.div`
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
`,bn=s.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,xn=s.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${L.agentLabelFg};
`,Sn=s.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${I.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.agentBubbleFg};
`,Cn=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,wn=s.button`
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
  animation: ${mn} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>gn+e*_n}ms;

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
`,Tn=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,En=s.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 2px solid ${L.inputFocusBorder};
  border-radius: 30px;
  background: ${I.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.inputPlaceholderFg};
`,Dn=s.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 0 20px;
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
`,On=[`Do you accept used returns?`,`How do I start an exchange?`],kn=`Hi Maya — thanks for reaching out. I checked order #1842 and your two bags of house blend are packed at our Buda roastery. They ship today, and you’ll get a tracking email as soon as the carrier scans the box. If you’d rather pick them up, we can hold the order for Thursday office hours or a Friday appointment. Just say which you prefer and I’ll set it up.

Thanks,
Joe the Coffee Guy`,An=s.span`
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
`,jn=s(Tn)`
  align-items: flex-end;
`,Mn=s.textarea`
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
  height: auto;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px solid ${L.inputFocusBorder};
  border-radius: 20px;
  background: ${I.white};
  color: ${L.agentBubbleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  resize: none;

  &:focus {
    outline: none;
  }
`;function Nn(){return(0,F.jsxs)(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[(0,F.jsx)(`circle`,{cx:`20`,cy:`20`,r:`20`,fill:`#f3d5c4`}),(0,F.jsx)(`circle`,{cx:`20`,cy:`16`,r:`7`,fill:`#e2b394`}),(0,F.jsx)(`path`,{d:`M8 36c2.2-7 7-10 12-10s9.8 3 12 10`,fill:`#c98462`}),(0,F.jsx)(`path`,{d:`M13 15c1.2-3 3.4-4.5 7-4.5 2.2 0 4 .6 5.4 1.8`,fill:`#3d2a22`}),(0,F.jsx)(`circle`,{cx:`17.2`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`}),(0,F.jsx)(`circle`,{cx:`22.6`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`})]})}function Pn({onClose:e}){let[t,n]=(0,P.useState)(kn),r=(0,P.useRef)(null);return(0,P.useLayoutEffect)(()=>{let e=r.current;e&&(e.style.height=`auto`,e.style.height=`${e.scrollHeight}px`)},[t]),(0,F.jsx)(z,{width:544,onClose:e,labelledBy:`example-ticket-title`,fill:!0,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(dn,{children:[(0,F.jsx)(B,{id:`example-ticket-title`,children:`We created an example customized ticket`}),(0,F.jsx)(V,{children:`Respond like an agent with our copilot assist.`})]}),(0,F.jsxs)(fn,{children:[(0,F.jsxs)(vn,{children:[(0,F.jsx)(An,{children:(0,F.jsx)(Nn,{})}),(0,F.jsxs)(bn,{children:[(0,F.jsx)(xn,{children:`Customer Ticket`}),(0,F.jsx)(Sn,{children:`Hi, I ordered two bags of the house blend yesterday for our office (order #1842) and tracking still says it hasn't shipped. We're in Buda — could I pick it up instead?`})]})]}),(0,F.jsxs)(jn,{children:[(0,F.jsx)(Mn,{ref:r,"aria-label":`Copilot suggested reply`,spellCheck:!1,value:t,onChange:e=>n(e.target.value)}),(0,F.jsx)(Dn,{type:`button`,children:`Send`})]})]}),(0,F.jsx)(W,{style:{justifyContent:`flex-end`},children:(0,F.jsx)(H,{type:`button`,onClick:e,children:`Done`})})]})})}function Fn({onClose:e}){return(0,F.jsx)(z,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(dn,{children:[(0,F.jsx)(B,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,F.jsx)(V,{children:`The more knowledge, the more it can answer.`})]}),(0,F.jsxs)(fn,{children:[(0,F.jsxs)(vn,{children:[(0,F.jsx)(yn,{"aria-hidden":`true`}),(0,F.jsxs)(bn,{children:[(0,F.jsx)(xn,{children:`AI agent`}),(0,F.jsx)(Sn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(Cn,{children:On.map((e,t)=>(0,F.jsx)(wn,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Tn,{children:[(0,F.jsx)(En,{children:`Ask AI agent a question`}),(0,F.jsx)(Dn,{type:`button`,children:`Send`})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,F.jsx)(M,{})]}),(0,F.jsx)(H,{type:`button`,onClick:e,children:`Done`})]})]})})}var In=s.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Ln=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Rn=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,zn=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Bn=s.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${I.grey[100]};
  border-radius: 4px;
`,Vn=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Hn=s.div`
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
`,Un=s.div`
  padding-left: 28px;
`;function Wn({onClose:e}){let[t,n]=(0,P.useState)(`gmail`),[r,i]=(0,P.useState)(!0);return(0,F.jsx)(z,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(In,{children:[(0,F.jsxs)(Ln,{children:[(0,F.jsx)(B,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,F.jsx)(V,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,F.jsxs)(Rn,{children:[(0,F.jsx)(zn,{children:`Choose your support email provider`}),(0,F.jsxs)(Bn,{children:[(0,F.jsxs)(Vn,{children:[(0,F.jsx)(k,{children:(0,F.jsx)(A,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,F.jsx)(j,{children:`Gmail`})})}),t===`gmail`&&(0,F.jsx)(Un,{children:(0,F.jsx)(k,{children:(0,F.jsx)(x,{checked:r,onChange:e=>i(e.target.checked),children:(0,F.jsx)(j,{children:`Create tickets from last 50 emails`})})})})]}),(0,F.jsx)(Hn,{children:(0,F.jsx)(`img`,{src:te,alt:``})})]}),(0,F.jsxs)(Bn,{children:[(0,F.jsx)(Vn,{children:(0,F.jsx)(k,{children:(0,F.jsx)(A,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,F.jsx)(j,{children:`Microsoft Exchange`})})})}),(0,F.jsx)(Hn,{children:(0,F.jsx)(`img`,{src:Te,alt:``})})]}),(0,F.jsx)(Bn,{children:(0,F.jsx)(Vn,{children:(0,F.jsx)(k,{children:(0,F.jsxs)(A,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,F.jsx)(j,{children:`Another email`}),(0,F.jsx)(b,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(it,{type:`button`,onClick:e,children:`Close`}),(0,F.jsx)(at,{type:`button`,onClick:e,children:`Next`})]})]})})}var Gn=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Kn=s.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,qn=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Jn=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Yn=s.input`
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
`,Xn=s.select`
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
`,Zn=s.button`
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
`,Qn=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`;function $n({onClose:e}){return(0,F.jsx)(z,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(Gn,{children:[(0,F.jsxs)(Ln,{children:[(0,F.jsx)(B,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,F.jsx)(V,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,F.jsxs)(Kn,{children:[(0,F.jsxs)(qn,{children:[(0,F.jsx)(Qn,{children:`Send an email invite`}),(0,F.jsx)(Yn,{type:`email`,"aria-label":`Send an email invite`})]}),(0,F.jsxs)(qn,{children:[(0,F.jsxs)(Jn,{children:[(0,F.jsx)(Qn,{children:`Give them a role`}),(0,F.jsx)(y,{"aria-hidden":`true`,width:16,height:16})]}),(0,F.jsxs)(Xn,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,F.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,F.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,F.jsx)(Zn,{type:`button`,children:`+ Add`})]})]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(it,{type:`button`,onClick:e,children:`Close`}),(0,F.jsx)(at,{type:`button`,onClick:e,children:`Invite`})]})]})})}var er={primary:`#191919`,desc:`#797979`},tr=s.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,nr=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,rr=s.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.titleFg};
`,ir=s.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,ar=s.button`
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
`,or=s.div`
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
`,sr=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,cr=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${er.primary};
`,lr=s.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${er.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,ur=s.div`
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
`,dr=s.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,fr=s.button`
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
`,pr=s(fr)`
  border: none;
  background: transparent;
  color: ${L.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,mr=s(fr)`
  border: none;
  background: ${L.emphasisFg};
  color: ${I.white};

  &:hover {
    opacity: 0.9;
  }
`,hr=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:m},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:de},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:ee},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:_},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:v}];function gr({onClose:e}){return(0,F.jsx)(z,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(tr,{children:[(0,F.jsxs)(nr,{children:[(0,F.jsx)(rr,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,F.jsx)(V,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,F.jsx)(ir,{children:hr.map(e=>(0,F.jsxs)(ar,{type:`button`,children:[(0,F.jsx)(or,{children:e.icon===`file`?(0,F.jsx)(se,{"aria-hidden":`true`}):(0,F.jsx)(`img`,{src:e.img,alt:``})}),(0,F.jsxs)(sr,{children:[(0,F.jsx)(cr,{children:e.title}),(0,F.jsx)(lr,{children:e.desc})]})]},e.id))})]}),(0,F.jsxs)(ur,{children:[(0,F.jsx)(pr,{type:`button`,onClick:e,children:`Cancel`}),(0,F.jsxs)(dr,{children:[(0,F.jsxs)(U,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,F.jsx)(M,{})]}),(0,F.jsx)(mr,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var _r=544,vr=433,yr=433,br=866,G=`cubic-bezier(0.16, 1, 0.3, 1)`,xr=1e3,Sr=620,Cr=c`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,wr=s.div`
  width: 100%;
  animation: ${Cr} 0.32s ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Tr=s.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Er=s.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?vr:0}px;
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
`,Dr=s.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${vr}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,Or=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,kr=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ar=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,jr=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Mr=s.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${L.subtleBorder};
  background: ${I.white};
`,Nr=s.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Pr=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Fr=s.div`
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
`,Ir=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Lr=s.div`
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
`,Rr=s.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,zr=s.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Br=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Vr=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.titleFg};
`,Hr=s.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${L.titleFg};
`,Ur=s.span`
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
`,Wr=s.button`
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
`,Gr=s(dn)`
  gap: 4px;
`,Kr=c`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,qr=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Jr=s(vn)`
  animation: ${Kr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${hn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Yr=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${qr} 0.4s ${G} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xr=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?yr:_r}px;
  transition: width 0.44s ${G};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Zr=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${L.blueBg};
  min-height: 560px;
`,Qr=s.div`
  padding: 40px 24px 0;
`,$r=s.span`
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
`,ei=s.div`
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
`,ti=s(fn)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${G};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ni=s(V)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${G}, transform 0.32s ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,ri=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ii=s.div`
  overflow: hidden;
  min-height: 0;
`,ai=s.div`
  flex: 1 1 auto;
  min-height: 12px;
`,oi=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,si=s(wn)`
  animation-delay: ${({$index:e})=>e*_n}ms;
`,ci=520,li=600,ui=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:T},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:w},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:ue}];function di({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,P.useState)(!1),[s,c]=(0,P.useState)(`professional`),[l,u]=(0,P.useState)(!1),[d,f]=(0,P.useState)(!1),[p,m]=(0,P.useState)(!1),h=(0,P.useRef)(0);return(0,P.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,P.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),ci),window.setTimeout(()=>f(!0),li)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,F.jsx)(z,{width:p?i??xr:a?br:_r,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,instantOverlay:!0,slowEnter:!0,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),Sr),!0))};return p?(0,F.jsx)(wr,{ref:n,children:r?(0,F.jsx)(r,{}):(0,F.jsx)(ne,{})}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(R,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,F.jsx)(N,{})}),(0,F.jsxs)(Tr,{children:[(0,F.jsxs)(Er,{$open:a,"aria-hidden":!a,children:[(0,F.jsxs)(Dr,{children:[(0,F.jsxs)(Or,{children:[(0,F.jsx)(B,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,F.jsx)(V,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,F.jsxs)(kr,{children:[(0,F.jsx)(Ar,{children:`Customize tone and voice`}),(0,F.jsxs)(jr,{children:[(0,F.jsxs)(Nr,{children:[(0,F.jsx)(Pr,{children:`AI agent name`}),(0,F.jsx)(Fr,{children:`AI agent`})]}),(0,F.jsxs)(Nr,{$gap:12,children:[(0,F.jsx)(Pr,{children:`Conversation style`}),(0,F.jsx)(Ir,{children:ui.map(e=>(0,F.jsxs)(Lr,{children:[(0,F.jsx)(Rr,{"aria-hidden":`true`,children:(0,F.jsx)(zr,{src:e.img,alt:``})}),(0,F.jsxs)(Br,{children:[(0,F.jsx)(Vr,{children:e.title}),e.sub&&(0,F.jsx)(Hr,{children:e.sub})]}),s===e.id?(0,F.jsxs)(Ur,{children:[(0,F.jsx)(E,{"aria-hidden":`true`}),`Selected`]}):(0,F.jsx)(Wr,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,F.jsx)(Mr,{children:(0,F.jsx)(H,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,F.jsx)(Xr,{$expanded:a,children:a?(0,F.jsxs)(Zr,{children:[(0,F.jsx)(Qr,{children:(0,F.jsx)($r,{children:`Ask your AI agent questions`})}),(0,F.jsxs)(ei,{children:[(0,F.jsxs)(Jr,{children:[(0,F.jsx)(yn,{"aria-hidden":`true`}),(0,F.jsxs)(bn,{children:[(0,F.jsx)(xn,{children:`AI agent`}),(0,F.jsx)(Sn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(ai,{"aria-hidden":`true`}),(0,F.jsx)(ri,{$open:d,children:(0,F.jsx)(ii,{children:(0,F.jsxs)(Yr,{children:[(0,F.jsx)(oi,{children:On.map((e,t)=>(0,F.jsx)(si,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Tn,{children:[(0,F.jsx)(En,{children:`Ask AI agent a question`}),(0,F.jsx)(Dn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Gr,{children:[(0,F.jsx)(B,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,F.jsx)(ni,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,F.jsxs)(ti,{$compact:!d,children:[(0,F.jsxs)(Jr,{children:[(0,F.jsx)(yn,{"aria-hidden":`true`}),(0,F.jsxs)(bn,{children:[(0,F.jsx)(xn,{children:`AI agent`}),(0,F.jsx)(Sn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,F.jsx)(ai,{"aria-hidden":`true`}),(0,F.jsx)(ri,{$open:d,children:(0,F.jsx)(ii,{children:(0,F.jsxs)(Yr,{children:[(0,F.jsx)(oi,{children:On.map((e,t)=>(0,F.jsx)(si,{type:`button`,$index:t,children:e},e))}),(0,F.jsxs)(Tn,{children:[(0,F.jsx)(En,{children:`Ask AI agent a question`}),(0,F.jsx)(Dn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,F.jsxs)(W,{children:[(0,F.jsx)(U,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,F.jsx)(H,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var fi=s.div`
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
`;var pi=s.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,mi=s.div`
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
`;var hi=s.button`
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
`,gi=s.div`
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
`,_i=s.span`
  display: inline-flex;
  color: #03363d;

  svg {
    width: 45px;
    height: 45px;
  }
`,vi=s.span`
  display: block;
  margin-top: 8px;
  font-size: 32px;
  line-height: 1;
`,yi=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;

  @media (max-width: 900px) {
    align-items: center;
  }
`,bi=s(W)`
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
`,xi=s.img`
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
`;function Si({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,F.jsx)(z,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(fi,{children:[(0,F.jsxs)(gi,{children:[(0,F.jsx)(yi,{children:(0,F.jsx)(_i,{"aria-hidden":`true`,children:(0,F.jsx)(ze,{})})}),(0,F.jsxs)(B,{id:`v4-completion-title`,children:[`You've seen only some of what Zendesk can do`,` `,(0,F.jsx)(vi,{role:`img`,"aria-label":`Celebrate`,children:`🎉`})]}),(0,F.jsx)(V,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,F.jsxs)(pi,{"aria-hidden":`true`,children:[(0,F.jsx)(mi,{}),(0,F.jsx)(xi,{src:g,alt:``})]})]}),(0,F.jsxs)(bi,{children:[(0,F.jsx)(H,{type:`button`,onClick:e,children:`See plan options`}),(0,F.jsx)(hi,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var Ci=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,wi=s.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${L.emphasisFg};
`,Ti=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Ei=s.div`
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
`,Di=s.div`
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
`,Oi=s.div`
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
`,ki=s.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${L.emphasisFg};
`,Ai=s.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,ji=s.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${L.emphasisFg};
`,Mi=s.div`
  font-size: 12px;
  line-height: 16px;
  color: ${L.emphasisFg};
`,Ni=s.button`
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
`,Pi=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Fi=s.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Ii=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,Li=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ri=s.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${L.emphasisFg};
`,zi=s.span`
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
`,Bi=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,Vi=s.button`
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
`,Hi=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Ui({onNotNow:e,onClose:t}){return(0,F.jsx)(z,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(Ci,{children:[(0,F.jsx)(wi,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,F.jsx)(Ti,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,F.jsx)(Ei,{children:Hi.map(e=>(0,F.jsxs)(Di,{$recommended:e.recommended,children:[e.tag&&(0,F.jsx)(Oi,{children:e.tag}),(0,F.jsx)(ki,{children:e.name}),(0,F.jsxs)(Ai,{children:[(0,F.jsx)(ji,{children:e.price}),(0,F.jsxs)(Mi,{children:[`per agent / month`,(0,F.jsx)(`br`,{}),`billed annually`]})]}),(0,F.jsx)(Ni,{type:`button`,children:`Select plan`}),(0,F.jsx)(Pi,{children:e.desc}),(0,F.jsx)(Fi,{}),(0,F.jsx)(Ii,{children:e.featuresTitle}),(0,F.jsx)(Li,{children:e.features.map(e=>(0,F.jsxs)(Ri,{children:[e.ai&&(0,F.jsxs)(zi,{children:[(0,F.jsx)(O,{}),`AI`]}),(0,F.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,F.jsxs)(Bi,{children:[(0,F.jsx)(U,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,F.jsx)(Vi,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var K=l,q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Wi=K.white,Gi=K.white;K.white,K.white;var J=`cubic-bezier(0.16, 1, 0.3, 1)`,Ki=`cubic-bezier(0.33, 0, 0.2, 1)`,Y=360,qi=720,Ji=1e3,Yi=216,Xi=392,Zi=`100%`,Qi=i`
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
`;var $i=c`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,ea=c`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ta=560,na=c`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,ra=c`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-6px) scale(0.99);
  }
`,ia=c`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,aa=c`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,oa=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,sa=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,ca=c`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,la=s.article`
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
    padding: 16px 8px;
  }
`,ua=s.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,da=s.section`
  margin-bottom: 24px;
`,fa=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,pa=s(p)`
  width: 18px;
  height: 18px;
  color: ${q.accent};
  flex-shrink: 0;
`,ma=s.ul`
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
`,ha=s.button`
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
`;function ga(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function _a({children:e}){let t=ga();return(0,F.jsx)(ha,{type:`button`,onMouseMove:t,children:e})}var va=s.span`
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
`;function ya({children:e,icon:t,...n}){let r=ga();return(0,F.jsxs)(ha,{type:`button`,onMouseMove:r,...n,children:[t&&(0,F.jsx)(va,{children:(0,F.jsx)(t,{"aria-hidden":`true`})}),e]})}var ba=s.button`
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
`;function xa({children:e,icon:t,...n}){return(0,F.jsxs)(ba,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,F.jsx)(t,{"aria-hidden":`true`}),e]})}var Sa=s.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  margin-bottom: 20px;
`,Ca=s.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`,wa=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ta=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
`,Ea=s.div`
  width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,Da=s.div`
  height: 100%;
  background: ${q.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Oa=s(we)`
  && {
    margin: 0;
    color: ${q.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,ka=s.div`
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
`,Aa=s.div`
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
`,ja=s.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,Ma=s.div`
  position: absolute;
  left: 0;
  width: ${Zi};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Gi:Wi};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${Y}ms ${J},
    height ${Y}ms ${J};

  ${({$wiping:e})=>e&&t`
      animation: ${$i} ${qi}ms ${Ki} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Na=s.li`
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
  background: ${({$open:e,$done:t})=>e?t?q.green100:q.blue100:`transparent`};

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
    gap: ${({$open:e})=>e?`16px`:`0`};
    padding: 8px;
    padding-bottom: ${({$open:e})=>e?`20px`:`8px`};
    min-height: auto;
  }
`,Pa=s.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${Yi}px;
  height: ${Yi}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Fa=s.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${Yi}px;
  height: ${Yi}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Ia=s.button`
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
`,La=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${ea} ${Y}ms ${J} both;

  @media (max-width: 480px) {
    padding-left: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ra=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${Y}ms ${J};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,za=s.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 480px) {
    gap: 16px;
  }
`,Ba=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${ea} ${Y}ms ${J} both;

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
`,Va=s.span`
  display: inline-flex;
  transition: transform ${Y}ms ${J};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ha=s.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Ua=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Wa=s.button`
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
      animation: ${ca} 0.32s ${J} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Ga=s.button`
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
`,Ka=s.button`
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
`,qa=s(Ka)`
  height: 40px;
  padding: 10px 16px;
  background: ${q.emphasis};
  color: ${K.white};
`,Ja=s(Ka)`
  background: transparent;
  color: ${q.emphasis};
`,Ya=s.button`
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
`,Xa=s.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Za=s.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
  white-space: nowrap;
`,Qa=s.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${q.eyebrowFg};
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,$a=s.span`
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
    color: ${q.eyebrowFg};
  }
`,eo=s.span`
  display: block;
  max-width: 148px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  letter-spacing: -0.0004px;
  text-align: center;
  color: ${q.eyebrowFg};

  & > span {
    white-space: nowrap;
  }
`;function to(e){let t=e.match(/^(.*\.)([^.]+\.[^.]+)$/);return t?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`span`,{children:t[1]}),(0,F.jsx)(`wbr`,{}),(0,F.jsx)(`span`,{children:t[2]})]}):e}var no=c`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ro=c`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,io=s.div`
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
          ${ro} 0.22s ease-in both
        `:t`
          ${no} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ao=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${q.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,oo=s.div`
  flex: 1 1 0;
  min-width: 0;
`,so=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.successFg};
`,co=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,lo=s.button`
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
`,uo=3200,fo=220;function po({onDismiss:e}){let[t,n]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),uo);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,fo);return()=>window.clearTimeout(n)},[t,e]),(0,F.jsxs)(io,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,F.jsx)(ao,{"aria-hidden":`true`,children:(0,F.jsx)(S,{})}),(0,F.jsxs)(oo,{children:[(0,F.jsx)(so,{children:`Copied email to clipboard`}),(0,F.jsx)(co,{children:`Send an email to see how your support is shaping up`})]}),(0,F.jsx)(lo,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,F.jsx)(N,{})})]})}var mo={primary:qa,basic:Ja};function ho(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,F.jsx)(xa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,F.jsx)(ya,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,F.jsxs)(Ya,{type:`button`,onClick:e.onClick,...t,children:[(0,F.jsx)(je,{"aria-hidden":`true`}),(0,F.jsxs)(Xa,{children:[(0,F.jsx)(Za,{children:e.label}),(0,F.jsx)(Qa,{children:e.sublabel})]})]},e.label);let n=mo[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,F.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,F.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,F.jsx)(i,{"aria-hidden":`true`})]},e.label)}function go(e){return(0,F.jsx)(yo,{children:e.map(e=>(0,F.jsxs)(bo,{children:[(0,F.jsx)(xo,{children:e.heading}),ho({...e,sublabel:void 0}),e.sublabel&&(0,F.jsx)(eo,{children:to(e.sublabel)})]},e.heading))})}function _o(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,F.jsxs)(yo,{children:[t&&(0,F.jsxs)(bo,{children:[(0,F.jsx)(xo,{children:`For admins like you`}),ho(t)]}),n&&(0,F.jsxs)(bo,{children:[(0,F.jsx)(xo,{children:`For your team`}),ho(n)]})]})}var vo=(0,P.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(0,F.jsxs)(Ua,{"data-accordion-chrome":!0,$open:t,children:[t?(0,F.jsx)(ae,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,F.jsx)(pe,{tag:`h3`,style:{margin:0,color:q.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,F.jsx)(we,{style:{margin:0,color:q.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,F.jsxs)(Na,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,F.jsx)(Fa,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,F.jsxs)(Ha,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,F.jsx)(Wa,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,F.jsx)(C,{"aria-hidden":`true`}):(0,F.jsx)(Ne,{"aria-hidden":`true`})}),p,(0,F.jsx)(Ga,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,F.jsx)(Va,{$open:t,"aria-hidden":`true`,children:(0,F.jsx)(me,{})})})]}),(0,F.jsx)(Ra,{$open:t,children:(0,F.jsxs)(za,{children:[t&&s.length>0&&(0,F.jsxs)(Ba,{children:[c===`copilot-columns`?_o(s):c===`headed-columns`?go(s):s.map(e=>ho(e)),c!==`headed-columns`&&s.filter(e=>e.variant===`share-email`&&e.sublabel).map(e=>(0,F.jsx)($a,{children:e.sublabel},e.sublabel))]}),t&&(0,F.jsx)(La,{children:(0,F.jsx)(Ia,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),yo=s.div`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 32px;
  align-items: start;
  width: 100%;

  @media (max-width: 480px) {
    justify-content: space-evenly;
    gap: 8px;
  }
`,bo=s.div`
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
`,xo=s.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,So=s.aside`
  position: relative;
  flex: 0 0 ${Xi}px;
  width: ${Xi}px;
  min-width: ${Xi}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border-left: 1px solid ${q.visualBorder};
  overflow: hidden;

  @media (max-width: 1024px) {
    ${({$fixedSide:e})=>e?``:`
    flex: none;
    width: 100%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid ${q.visualBorder};
    min-height: 280px;
    `}
  }

  @media (max-width: 640px) {
    display: ${({$fixedSide:e})=>e?`block`:`none`};
  }
`,Co=s.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${ta}ms ${J}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,wo=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,To=s.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e,$duration:n})=>e?t`${e} ${n??Y}ms ${n?`cubic-bezier(0.33, 0, 0.2, 1)`:J} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Eo(e,t){return e&&t?q.green100:q.blue200}var Do=[`What can copilot do?`,`Help me get started`],Oo={"ai-agent":ie,knowledge:Ce,copilot:ce,default:Fe},ko={"ai-agent":ye,knowledge:fe,copilot:oe},Ao=`support@joescoffee.zendesk.com`;function jo(e){return e?[{label:`Ask AI agent customer questions`,icon:Pe,variant:`primary`}]:[{label:`Create an AI agent`,icon:Pe,variant:`primary`}]}function Mo(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function No(e,t=!1){return e.id===`ai-agent`?Mo(t):e.description}var X=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Pe,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Me,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Guides agents, helps admins.`,layout:`copilot-columns`,actions:[{label:`What it does`,icon:p,variant:`copilot-prompt`,column:`admin`},{label:`See a ticket`,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Connect your email, or start with one we made for you.`,layout:`headed-columns`,actions:[{heading:`Already have one`,label:`Connect email`,icon:ke,variant:`primary`},{heading:`Need one now`,label:`Copy address`,sublabel:Ao,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:Ae,variant:`primary`}]}],Po=X.length;function Fo(e){return e?X.findIndex(t=>t.id===e):-1}function Io(e){return e===`knowledge`}function Lo(e){return e===`copilot`}var Z=`idle`;function Ro(e,t){return e&&t?t:Z}function zo(e){return e===Z?Ie:Oo[e]||Oo.default}function Bo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function Vo({aiGlowOpen:e,openRowDone:t}){return e?(0,F.jsx)(Pa,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:t?Le:Re,alt:``})}):null}function Ho({taskId:e,active:t,done:n,forceDirection:r,fixedSide:i=!1,revealMs:a}){let o=Ro(t,e),s=(0,P.useRef)(o),c=(0,P.useRef)(!0),l=a??Y,u=typeof a==`number`,[d,f]=(0,P.useState)(!1),[p,m]=(0,P.useState)({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:u});(0,P.useEffect)(()=>{f(!0)},[]),(0,P.useLayoutEffect)(()=>{if(c.current){c.current=!1,s.current=o;return}let e=s.current;if(e===o)return;let t=Fo(e===Z?null:e),n=Fo(o===Z?null:o),i=1;r===1||r===-1?i=r:t<0&&n>=0?i=1:n<0&&t>=0?i=-1:n>t?i=1:n<t&&(i=-1),m({outgoingVisualKey:e||null,incomingVisualKey:o,direction:i,animateEnter:e===Z});let a=window.setTimeout(()=>{m({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:!1}),s.current=o},l);return()=>window.clearTimeout(a)},[o,r,l]);let h=Eo(t,n),g=p.incomingVisualKey??o,_=g===Z,v=Io(g),y=Lo(g),b=u?na:p.direction>0?ia:aa,x=u?ra:p.direction>0?oa:sa;return(0,F.jsxs)(So,{$fixedSide:i,"aria-label":`Task preview`,children:[(0,F.jsx)(Co,{$color:h,$animate:d}),(0,F.jsxs)(wo,{children:[p.outgoingVisualKey&&(0,F.jsx)(To,{$layered:!0,$idleVisual:p.outgoingVisualKey===Z,$copilotVisual:Lo(p.outgoingVisualKey),$knowledgeVisual:Io(p.outgoingVisualKey),$animation:x,$duration:u?l:void 0,src:zo(p.outgoingVisualKey),alt:``}),g&&(0,F.jsx)(To,{$layered:!!p.outgoingVisualKey,$idleVisual:_,$copilotVisual:y,$knowledgeVisual:v,$animation:p.outgoingVisualKey||p.animateEnter?b:void 0,$duration:u?l:void 0,src:zo(g),alt:_?``:ko[g]??``})]})]})}function Uo(){let e=X[0];return(0,F.jsx)(ja,{children:(0,F.jsx)(vo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:No(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function Wo({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,initialModal:i=null}){let a=e>(0,P.useRef)(e).current,o=r&&!a,[s,c]=(0,P.useState)(()=>r?null:X[0].id),[l,u]=(0,P.useState)({}),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(i===`ask-agent`?`ask-agent`:null),[h,g]=(0,P.useState)(!1),_=(0,P.useRef)(l),v=(0,P.useRef)(0),y=(0,P.useRef)(null),[b,x]=(0,P.useState)(null),[S,C]=(0,P.useState)(null),w=(0,P.useCallback)(e=>e===`ai-agent`?a||!!l[`ai-agent`]:!!l[e],[a,l]),T=(0,P.useCallback)(()=>{let e=y.current,{openRowGradient:t,aiGlowOpen:n}=Bo(e,s);x(t),C(n)},[s]);(0,P.useEffect)(()=>{_.current=l},[l]),(0,P.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,P.useEffect)(()=>{if(!d)return;let e=window.setTimeout(()=>f(null),qi);return()=>window.clearTimeout(e)},[d]),(0,P.useEffect)(()=>{!a||!t||(u(e=>({...e,"ai-agent":!0})),c(`knowledge`))},[a,t]);let ee=s?w(s):!1,E=e=>{c(t=>t===e?null:e)},D=(e,t)=>{if(t.stopPropagation(),l[e]){window.clearTimeout(v.current),f(null),u(t=>({...t,[e]:!1})),c(e);return}f(e),u(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=_.current,n=X.findIndex(t=>t.id===e),r=[...X.slice(n+1),...X.slice(0,n)].find(e=>!t[e.id]);r&&c(r.id)},Ji)},O=X.reduce((e,t)=>t.id===`ai-agent`?e+(a||l[`ai-agent`]?1:0):e+ +!!l[t.id],0),te=O===Po,[k,A]=(0,P.useState)(!1),[j,M]=(0,P.useState)(!1),[ne,re]=(0,P.useState)(!1),ie=(0,P.useRef)(!1);(0,P.useEffect)(()=>{te&&!ie.current&&(ie.current=!0,A(!0))},[te]);let oe=(0,P.useCallback)(()=>{A(!1),M(!0)},[]),se=(0,P.useCallback)(()=>{A(!1),re(!0)},[]),ce=(0,P.useCallback)(()=>{M(!1),A(!0)},[]),le=(0,P.useCallback)(()=>{M(!1),re(!0)},[]);(0,P.useLayoutEffect)(()=>{T();let e=y.current;if(!e)return;let t=s?e.querySelector(`[data-v7-accordion-item][data-task-id="${s}"]`):null,n=new ResizeObserver(T);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,T),()=>{n.disconnect(),window.removeEventListener(`resize`,T)}},[s,T,a,t,d,l]);let ue=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(Ao)}catch{let e=document.createElement(`textarea`);e.value=Ao,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}g(!0)},[]),de=(0,P.useCallback)(()=>g(!1),[]),fe=(e,t=!1)=>(e.id===`ai-agent`?jo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>m(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>m(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>m(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>m(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>m(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:ue}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>m(`invite-team`)}:t),me=e=>{let i=e.id===`ai-agent`;if(i&&r&&!a)return(0,F.jsx)(vo,{taskId:e.id,open:s===e.id,done:!1,wiping:!1,title:e.title,description:No(e,!1),actions:fe(e,!1),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);if(i&&a)return(0,F.jsx)(vo,{taskId:e.id,ref:n,hidden:!t,open:s===e.id,done:!0,wiping:!1,title:e.title,description:No(e,!0),actions:fe(e,!0),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);let c=!o&&s===e.id,u=e.id===`ai-agent`?w(`ai-agent`):!!l[e.id];return(0,F.jsx)(vo,{taskId:e.id,open:c,done:u,wiping:d===e.id,title:e.title,description:No(e,u),actions:fe(e,u),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id)},he=o&&s===`ai-agent`,ge=he?`ai-agent`:s,_e=he||!o&&!!s,ve=he?!1:ge?w(ge):!1;return ne?(0,F.jsx)(Cs,{}):(0,F.jsxs)(la,{"aria-labelledby":`launchpad-heading`,children:[(0,F.jsx)(Qi,{}),(0,F.jsx)(Jo,{}),(0,F.jsx)(Yo,{}),(0,F.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,F.jsxs)(Sa,{children:[(0,F.jsxs)(Ca,{children:[(0,F.jsxs)(wa,{children:[(0,F.jsx)(ae,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:q.defaultFg},children:`Set up your trial essentials`}),(0,F.jsx)(pe,{style:{margin:0,color:q.descFg},children:`We've started your trial with content from your website. Keep going to see more.`})]}),(0,F.jsxs)(Oa,{children:[O,` of `,Po,` completed`]})]}),(0,F.jsx)(Ta,{children:(0,F.jsx)(Ea,{role:`meter`,"aria-label":`Trial essentials completed`,"aria-valuemin":0,"aria-valuemax":Po,"aria-valuenow":O,children:(0,F.jsx)(Da,{style:{width:`${O/Po*100}%`}})})})]}),(0,F.jsxs)(ka,{children:[(0,F.jsxs)(Aa,{ref:y,children:[(0,F.jsx)(Vo,{aiGlowOpen:S,openRowDone:ee}),b&&d===s&&(0,F.jsx)(Ma,{$top:b.top,$height:b.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,F.jsx)(ja,{"data-v7-accordion":!0,children:X.map(e=>me(e))})]}),(0,F.jsx)(Ho,{taskId:ge,active:_e,done:ve})]})]}),p===`articles`&&(0,F.jsx)(un,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>m(null),onResolved:()=>m(null)}),p===`add`&&(0,F.jsx)(gr,{onClose:()=>m(null)}),p===`ask-agent`&&(0,F.jsx)(Fn,{onClose:()=>m(null)}),p===`example-ticket`&&(0,F.jsx)(Pn,{onClose:()=>m(null)}),p===`connect-email`&&(0,F.jsx)(Wn,{onClose:()=>m(null)}),p===`invite-team`&&(0,F.jsx)($n,{onClose:()=>m(null)}),k&&!j&&(0,F.jsx)(Si,{onSeePlans:oe,onKeepExploring:se,onClose:()=>A(!1)}),j&&(0,F.jsx)(Ui,{onNotNow:le,onClose:ce}),h&&(0,Ve.createPortal)((0,F.jsx)(po,{onDismiss:de}),document.body)]})}var Go=()=>Object.fromEntries(X.map(e=>[e.id,!0]));function Ko(){let[e,t]=(0,P.useState)(null),[n,r]=(0,P.useState)(Go),[i,a]=(0,P.useState)(null),[o,s]=(0,P.useState)(null),[c,l]=(0,P.useState)(!1),u=(0,P.useRef)(null),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(null),h=(0,P.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=Bo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,P.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),qi);return()=>window.clearTimeout(e)},[i]),(0,P.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(Ao)}catch{let e=document.createElement(`textarea`);e.value=Ao,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,P.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?jo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>s(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qi,{}),(0,F.jsxs)(ka,{children:[(0,F.jsxs)(Aa,{ref:u,children:[(0,F.jsx)(Vo,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,F.jsx)(Ma,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,F.jsx)(ja,{"data-v7-accordion":!0,children:X.map(t=>{let r=!!n[t.id];return(0,F.jsx)(vo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:No(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,F.jsx)(Ho,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,F.jsx)(un,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,F.jsx)(gr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,F.jsx)(Fn,{onClose:()=>s(null)}),o===`example-ticket`&&(0,F.jsx)(Pn,{onClose:()=>s(null)}),o===`connect-email`&&(0,F.jsx)(Wn,{onClose:()=>s(null)}),o===`invite-team`&&(0,F.jsx)($n,{onClose:()=>s(null)}),c&&(0,Ve.createPortal)((0,F.jsx)(po,{onDismiss:b}),document.body)]})}var qo=la;function Jo(){return(0,F.jsxs)(ua,{children:[(0,F.jsx)(we,{style:{margin:0,color:q.eyebrowFg},children:`Launchpad`}),(0,F.jsx)(be,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:q.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function Yo(){return(0,F.jsxs)(da,{children:[(0,F.jsxs)(fa,{children:[(0,F.jsx)(ae,{tag:`h2`,style:{margin:0,color:q.defaultFg},children:`Get help from admin copilot`}),(0,F.jsx)(pa,{"aria-hidden":`true`})]}),(0,F.jsx)(ma,{children:Do.map(e=>(0,F.jsx)(`li`,{children:(0,F.jsx)(_a,{children:e})},e))})]})}var Xo=l,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},Zo=1800,Qo=110,$o=`cubic-bezier(0.16, 1, 0.3, 1)`,es=392,ts=c`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ns=s.section`
  animation: ${ts} 0.55s ${$o} both;
  animation-delay: ${({$index:e=0})=>e*Qo}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,rs=s.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,is=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,as=s.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${Xo.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,os=s.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,ss=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,cs=s.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,ls=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,us=s.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,ds=s.button`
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
`,fs=s.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${Xo.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,ps=s.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${Xo.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,ms=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,hs=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,gs=s(we)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,_s=s.button`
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
  color: ${Xo.grey[600]};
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
`,vs=s.div`
  flex: 0 0 ${es}px;
  width: ${es}px;
  min-width: ${es}px;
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
`,ys=[`{More stuff}`,`Trial essentials`];ys[0];var bs=ys[1],xs=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Ss(){let[e,t]=(0,P.useState)(ys[0]);return(0,F.jsxs)(qo,{"aria-label":`Launchpad`,children:[(0,F.jsx)(ns,{$index:0,children:(0,F.jsx)(Jo,{})}),(0,F.jsxs)(rs,{children:[(0,F.jsx)(ns,{$index:1,children:(0,F.jsx)(Yo,{})}),(0,F.jsx)(ns,{$index:2,children:(0,F.jsxs)(is,{children:[(0,F.jsx)(ae,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,F.jsxs)(as,{children:[(0,F.jsx)(os,{children:(0,F.jsx)(he,{"aria-hidden":`true`})}),(0,F.jsxs)(ss,{children:[(0,F.jsx)(pe,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,F.jsx)(pe,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,F.jsx)(ns,{$index:3,children:(0,F.jsxs)(is,{children:[(0,F.jsx)(cs,{children:(0,F.jsxs)(ls,{children:[(0,F.jsx)(ae,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,F.jsx)(we,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,F.jsx)(us,{role:`tablist`,children:ys.map(n=>(0,F.jsx)(ds,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===bs?(0,F.jsx)(Ko,{}):(0,F.jsxs)(fs,{children:[(0,F.jsx)(ps,{children:xs.map(e=>(0,F.jsxs)(ms,{children:[(0,F.jsxs)(hs,{children:[(0,F.jsx)(pe,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,F.jsx)(gs,{children:e.subtitle})]}),(0,F.jsx)(_s,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,F.jsx)(me,{"aria-hidden":`true`})})]},e.id))}),(0,F.jsx)(vs,{"aria-hidden":`true`,children:(0,F.jsx)(`img`,{src:Fe,alt:``})})]})]})})]})]})}function Cs(){let[e,t]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),Zo);return()=>window.clearTimeout(e)},[]),e?(0,F.jsx)(Ss,{}):(0,F.jsx)(_e,{})}var ws=`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='57'%20height='57'%20viewBox='0%200%2057%2057'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Avatar'%3e%3ccircle%20id='Ellipse%202225'%20cx='28.5'%20cy='28.5'%20r='28.5'%20fill='%238D59B1'/%3e%3cg%20id='Icon'%3e%3cpath%20d='M18.7664%2013.9024C19.1902%2013.9016%2019.5658%2014.1751%2019.6951%2014.5788L20.1926%2016.1319C20.2892%2016.4182%2020.4504%2016.6782%2020.6636%2016.8917C20.8762%2017.1046%2021.1347%2017.2656%2021.419%2017.3623L22.9539%2017.8468C23.3582%2017.9744%2023.6333%2018.349%2023.6341%2018.7729C23.635%2019.1969%2023.3612%2019.5726%2022.9575%2019.7017L21.4206%2020.1933C21.1356%2020.2899%2020.8765%2020.4511%2020.6636%2020.6644C20.4505%2020.8779%2020.2893%2021.1378%2020.1926%2021.4241L19.7016%2022.9577C19.5734%2023.3581%2019.2026%2023.6309%2018.7822%2023.6341C18.3618%2023.6373%2017.9868%2023.3702%2017.8526%2022.9718L17.3348%2021.4355C17.2359%2021.1469%2017.072%2020.8831%2016.8569%2020.6676C16.6432%2020.4536%2016.3839%2020.291%2016.0987%2020.1919L14.5768%2019.701C14.1756%2019.5715%2013.9033%2019.1984%2013.9024%2018.7767C13.9016%2018.355%2014.1724%2017.9808%2014.5732%2017.8498L16.1184%2017.3447C16.4056%2017.2466%2016.6667%2017.0842%2016.8817%2016.8695C17.0955%2016.6561%2017.2582%2016.3967%2017.3575%2016.1109L17.8403%2014.5824C17.968%2014.1783%2018.3425%2013.9033%2018.7664%2013.9024Z'%20fill='white'/%3e%3cpath%20d='M33.5343%2021.4236C32.7003%2021.0716%2031.8035%2020.8925%2030.8983%2020.8972C29.993%2020.9019%2029.0981%2021.0902%2028.2678%2021.4508C27.4374%2021.8114%2026.6889%2022.3368%2026.0675%2022.9951C26.0031%2023.0633%2025.9402%2023.1329%2025.8789%2023.2036L25.8433%2023.0924C25.5828%2022.218%2025.0554%2021.5936%2024.4309%2021.1875C25.2513%2020.354%2026.2248%2019.6856%2027.2987%2019.2193C28.4309%2018.7275%2029.6512%2018.4707%2030.8857%2018.4643C32.1201%2018.4579%2033.343%2018.7021%2034.4803%2019.1821C35.6176%2019.662%2036.6457%2020.3678%2037.5023%2021.2567C38.3589%2022.1456%2039.0262%2023.199%2039.4639%2024.3533C39.7529%2025.1156%2039.9377%2025.9113%2040.015%2026.7191C41.7613%2026.9914%2043.0976%2028.502%2043.0976%2030.3247V32.7576C43.0976%2034.7413%2041.5149%2036.3553%2039.5433%2036.4058C39.0364%2038.6642%2037.782%2039.9958%2036.4812%2040.7341C35.7359%2041.1572%2035.013%2041.3653%2034.4797%2041.469C34.2112%2041.5212%2033.9849%2041.5481%2033.8198%2041.562L33.8027%2041.5634C33.4452%2042.4622%2032.5674%2043.0976%2031.5412%2043.0976C30.1975%2043.0976%2029.1082%2042.0083%2029.1082%2040.6646C29.1082%2039.321%2030.1975%2038.2317%2031.5412%2038.2317C32.3554%2038.2317%2033.0763%2038.6317%2033.5179%2039.246C33.5177%2039.144%2033.5174%2039.144%2033.5171%2039.144L33.5136%2039.144L33.5104%2039.144L33.5227%2039.1436C33.5398%2039.1429%2033.5716%2039.1413%2033.6162%2039.1376C33.7056%2039.1301%2033.8439%2039.1142%2034.0153%2039.0808C34.3617%2039.0135%2034.82%2038.8795%2035.2803%2038.6183C35.906%2038.2632%2036.6193%2037.63%2037.0229%2036.407H37.0152C36.3434%2036.407%2035.7988%2035.8624%2035.7988%2035.1905V27.8918C35.7988%2027.2199%2036.3434%2026.6753%2037.0152%2026.6753H37.561C37.4925%2026.1776%2037.3679%2025.6879%2037.1889%2025.2158C36.868%2024.3693%2036.3787%2023.5968%2035.7505%2022.945C35.1223%2022.2931%2034.3684%2021.7755%2033.5343%2021.4236Z'%20fill='white'/%3e%3cpath%20d='M23.5167%2023.8044L24.4627%2026.7636C24.8969%2028.065%2025.9513%2029.1185%2027.2384%2029.5523L30.1537%2030.4663C31.1927%2030.7607%2031.1927%2032.341%2030.1537%2032.6353C29.8359%2032.7529%2029.4398%2032.8705%2029.0107%2032.9979C27.7435%2033.374%2026.189%2033.8353%2025.5171%2034.6339C24.7167%2035.316%2024.238%2036.9175%2023.8571%2038.1917C23.7361%2038.5961%2023.6251%2038.9676%2023.5167%2039.2663C23.3617%2039.7311%2022.9275%2040.0564%2022.4468%2040.0564C21.9505%2040.0564%2021.5163%2039.7465%2021.3613%2039.2818L20.3843%2036.3691C19.9501%2035.0677%2018.8957%2034.0142%2017.5931%2033.5649L14.6933%2032.6353C14.2281%2032.4804%2013.9024%2032.0466%2013.9024%2031.5508C13.9024%2031.0551%2014.2126%2030.6213%2014.6933%2030.4663C14.9868%2030.3686%2015.294%2030.2747%2015.6075%2030.1788C17.5798%2029.5756%2019.802%2028.896%2020.4309%2026.7171L21.3458%2023.8044C21.5509%2023.0818%2022.3797%2022.8623%2022.9638%2023.1457C23.2188%2023.2694%2023.4272%2023.489%2023.5167%2023.8044Z'%20fill='white'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e`,Ts=``+new URL(`avatar-agent-photo-CwHAodx0.png`,import.meta.url).href,Es=``+new URL(`avatar-customer-photo-Dpi-9uuw.png`,import.meta.url).href,Ds=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAblJREFUeAHNVc1OwkAQnm2gXFq0LRK2F+JZa6I+iSZG4/uJ+ixGL5Y7kEA50B6wl1ZSnB3aZtkWwoGDk2xmZ3f2m5/dr2VrFDiiaHBkOTpgo5gs4yX4vg9pkoDjONBxOsC5WzmQ4H4YhhBGC9J6qwXepQemYdI+K3o4eHuBOP6pAPAeB8fu0JxAohDSNN3yMQ0D7u8eoIXgDYE3Ho8I7Ob6FqNdUeRZMIVgHuB8QVqIruvgYtYUBCsQ4/PrA/yhDwH69/vnm5KTPKJpmnSIc06jkNf3ATDUT4/PlQoc5wxkjP9/y3sBRX/ldy/bu/hAgExayLKs1IcAqsAaHcwNxhhomlaCkoO2uwjhpzG2bcsHxEK+WALJ4EUAeS1TMtWK0tTI+7IqqqkTyrBttskIo6jMrtr0bVvsC78IH76Qk/YpaXrYlmWBgVwcDr9p8F4PbKSb67q4Z5cg6W+KjJjhCIiCUU5DQb1ut0sB2Gq1otBxHMNkMoLRZEx0U/mqimCUbTvEKO/Cg2ZT37QCe7Ku65ngc4QtmM+nsEAtxEUOW7ZNX6Hi66JKmaEqcg/FBdTZdRdzEPX2/SXUvT8JnAWDlrsztgAAAABJRU5ErkJggg==`,Os=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAtpJREFUeAGtVFtrE1EQng3trpSskKTCxmJbH1JrE8GkhdRib7YVqfog4qOC/04RRHqztj5oKxhLSWrbPDQptCk0CZgLZLeQ7IbEmYm7ZpOgCA6c3XP9ZuY73xyhjgb/0br+tiGfz3MTJRFkpwwej+ffAClgXdfhIL4Ph4cH3G822ekERemDsdExcGJfEATbulCr1WwppzNp2Pz4gYEoKr2ig883BAaOT1OnNuDx8QkYHLhuA3Q0D05SJ7C6tsz9hbn7IHZLfHBmahamJmdAFCWQRBGmsV8HAR1vQDab6QyoqipEIl8Z4OmTZyDLl0HTVFC8fbwuSRIM+XxQwUh7e3vh0eJjdrCxuW6jxQKMxnYZIBQchZ6eHk6dbHhoGJAW7g/0D/L/PH2ODmWYnpphB/uH+785rFarzOHrN68YkIgmI6/UzLFpmqZhZCI3c0w0vHj+ki+Ub7lYLP4Ck9kzGUmFycfUWwHt8wKfzeV+IBVXGoAlrcRLoWAIbmCKZCurS3x48cHDxjGUB0VAmZBTmnc4HHCUOIKt7U9QKBbA7fZAF01WdcM6ZPJVb/pyr0NBmXvJxO5udtBFk4TMFxPdhQR6JCsU8szh2vsVGzClZ+gVnF9uo4CwOGWXy8USUHGx3gjVAlARoNVoj3pxQWEzIF2cy+XmNav0/CN+iO1FIRy+A4Moj3j8ACI7EZi8Ow1exct7SMRr66sQvD0KAX8Akknk78uWtU5m6TDgv8VRbm9/RpGXUNBXef7sLGXVa/I4yX9FUbgQonsxLoRQcKwdkHQ1f2++wRtGkc/lkGgRQRJQLpcZNINip/Q0VYN3S2+Zz3B4wqZVS9h0i3QohfUc2fnGm03rv9aPD8UlOEZwcswPB/7nZhfA6/VakqI/A5oDUwp0EXvfY8hZ1gZsZjJy04+cB6xqaX7CBMMwrAg7WSabxogMbBWWl8fd/sDaImwGNBf+5KA1ouY5aj8B6td0D3UC6qEAAAAASUVORK5CYII=`,ks=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAftJREFUeAGtVEtPwkAQnjbScihnbQw08XERfAAJQRMJ3kSj4WKMP80Y76jE+BPUg3qAYkRMeJwpFzUBLm0JOLOkBLqVcOBLNrvdnfnmm5ndCgMEzBEizBkL0w7b7TbcP+TBsqyJ/WRyD7YiW54+I4WUuXtIkgSSLHNOJb0Apmly9oxw/MNB02jC1fUl/Px+Q3r/gCM0UXGhWOD2icezhk/Pj2wu6kVQVRXUJZWzqXyVwWg14d+UHdTqVeh2O2xtoNLPygekUmlMn0+dAk4l7HQ6nJGO3zKSRcIRzpkC1lGAJyHlr5cKI3UOqF4tTC28EQFFCXCkr28vrEH9fn9ISAsaRFSr1ziHgKJAMKiB3++HZGKXO6eA5UoZRFFkPCItaDiNcOMoc8JmMtY0DZY8GlQqFbFcbcbDFFaxDkbL4AzX19YxTWXinnmpJFA9iUvo9XqDm7scVztK9TBzDLJP5l6KZZnDPUGg4rPZuVrs6ZEKN2E4vAnCQIDbfI4j9AJxnJ9dDLscj8Y4ddRV/V2fiYygqstsZoSLiyqEQtroMIF1ogveaNRmIiN1O9s7Q8LxYtNroEaEgiHsnA6zIhaNY1YB1rgFAQtKC4qSPc2Czyfh3cKi2/ZMZOS3urLGOIhLsG2bSXT/cca/naBu0L4botvAy9F5VtMCM3U4/gDeqhVLvpuB3wAAAABJRU5ErkJggg==`,As=`cubic-bezier(0.16, 1, 0.3, 1)`,js=`cubic-bezier(0.33, 0, 0.2, 1)`,Ms=55,Ns=s.div`
  position: relative;
  width: 228px;
  height: 353px;
  flex-shrink: 0;
`,Ps=s.div`
  position: relative;
  width: 228px;
  height: 353px;
`,Fs=s.div`
  position: absolute;
  top: 0;
  width: 57px;
  height: 57px;
  border-radius: 50%;
  overflow: hidden;
  opacity: ${({$on:e})=>+!!e};
  transform: translateY(${({$on:e})=>e?0:-22}px);
  transition:
    opacity 480ms ${As},
    transform 480ms ${As};
  flex-shrink: 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,Is=s(Fs)`
  left: 37px;
  z-index: 1;
`,Ls=s(Fs)`
  left: 85px;
  z-index: 2;
`,Rs=s(Fs)`
  left: 133px;
  z-index: 3;
`,zs=s.svg`
  position: absolute;
  left: 108px;
  top: 66px;
  width: 3px;
  height: 58px;
  overflow: visible;
  pointer-events: none;

  path {
    fill: none;
    stroke: #a47ebf;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: ${({$drawn:e})=>e?`6 6`:Ms};
    stroke-dashoffset: ${({$on:e,$drawn:t})=>t||e?0:Ms};
    transition: stroke-dashoffset 900ms ${As};
  }
`,Bs=s.div`
  position: absolute;
  left: 0;
  top: 124px;
  width: 228px;
  height: 229px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 16px 24px rgba(12, 12, 13, 0.16);
  overflow: hidden;
  opacity: ${({$on:e})=>+!!e};
  transition: opacity 400ms ${As};
`,Vs=s.div`
  height: 48px;
  background: #2f3130;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #fff;
`,Hs=s.div`
  height: 1px;
  background: #eae9e8;
  margin: 17px 0 0;
`,Us=s.div`
  position: absolute;
  left: 0;
  width: 228px;
  height: 28px;
  opacity: ${({$on:e})=>+!!e};
  transform: translateX(${({$on:e})=>e?0:-16}px);
  transition:
    opacity ${({$duration:e})=>e}ms ${js},
    transform ${({$duration:e})=>e}ms ${js};

  img {
    position: absolute;
    left: 26px;
    top: 0;
    width: 20px;
    height: 20px;
    display: block;
  }
`,Ws=s(Us)`
  top: 67px;
`,Gs=s(Us)`
  top: 124px;
`,Ks=s(Us)`
  top: 182px;
`,qs=s.span`
  position: absolute;
  left: 65px;
  height: 8px;
  border-radius: 20px;
  background: #eae9e8;

  ${({$top:e,$width:n})=>t`
    top: ${e}px;
    width: ${n}px;
  `}
`;function Js({revealExtraRows:e=!1,itemDuration:t=4300,firstItemAt:n=400}){let r=1200,i=n+t,a=Math.max(1200,i-r),o=Math.max(1200,t-120),s=Math.max(1200,t-720),[c,l]=(0,P.useState)(!1),[u,d]=(0,P.useState)(!1),[f,p]=(0,P.useState)(!1),[m,h]=(0,P.useState)(!1),[g,_]=(0,P.useState)(!1),[v,y]=(0,P.useState)(!1),[b,x]=(0,P.useState)(!1),[S,C]=(0,P.useState)(!1),[w,T]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{if(typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){l(!0),d(!0),p(!0),h(!0),_(!0),y(!0),x(!0);return}let e=[setTimeout(()=>l(!0),80),setTimeout(()=>d(!0),320),setTimeout(()=>p(!0),560),setTimeout(()=>h(!0),720),setTimeout(()=>_(!0),1500),setTimeout(()=>y(!0),900),setTimeout(()=>x(!0),r)];return()=>e.forEach(clearTimeout)},[r]),(0,P.useEffect)(()=>{if(!e)return;if(typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){C(!0),T(!0);return}let t=[setTimeout(()=>C(!0),120),setTimeout(()=>T(!0),720)];return()=>t.forEach(clearTimeout)},[e,120,720]),(0,F.jsx)(Ns,{"aria-hidden":`true`,children:(0,F.jsxs)(Ps,{children:[(0,F.jsx)(Is,{$on:c,children:(0,F.jsx)(`img`,{src:ws,alt:``})}),(0,F.jsx)(Ls,{$on:u,children:(0,F.jsx)(`img`,{src:Ts,alt:``})}),(0,F.jsx)(Rs,{$on:f,children:(0,F.jsx)(`img`,{src:Es,alt:``})}),(0,F.jsx)(zs,{$on:m,$drawn:g,viewBox:`0 0 3 58`,"aria-hidden":`true`,children:(0,F.jsx)(`path`,{d:`M1.5 1.5V56.5`})}),(0,F.jsxs)(Bs,{$on:v,children:[(0,F.jsx)(Vs,{children:`Knowledge`}),(0,F.jsx)(Hs,{}),(0,F.jsxs)(Ws,{$on:b,$duration:a,children:[(0,F.jsx)(`img`,{src:Ds,alt:``}),(0,F.jsx)(qs,{$top:7,$width:89}),(0,F.jsx)(qs,{$top:20,$width:62})]}),(0,F.jsxs)(Gs,{$on:S,$duration:o,children:[(0,F.jsx)(`img`,{src:Os,alt:``}),(0,F.jsx)(qs,{$top:1,$width:89}),(0,F.jsx)(qs,{$top:14,$width:62})]}),(0,F.jsxs)(Ks,{$on:w,$duration:s,children:[(0,F.jsx)(`img`,{src:ks,alt:``}),(0,F.jsx)(qs,{$top:1,$width:89}),(0,F.jsx)(qs,{$top:14,$width:62})]})]})]})})}var Ys=l,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Xs=[{label:`Finding the best content to create an overview article`,visual:`knowledge`},{label:`Generating additional knowledge center articles`,visual:`knowledge`},{label:`Customizing your first ticket experience`,visual:`copilot`},{label:`Configuring your first AI agent`,visual:`ai-agent`}],Zs={normal:{initialDelay:400,revealStagger:4800,spin:4300,hold:800},reduced:{initialDelay:20,revealStagger:70,spin:90,hold:150}},Qs=c`
  from { opacity: 0; }
  to { opacity: 1; }
`,$s=c`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,ec=s.div`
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
  animation: ${Qs} 0.24s ease-out both;

  /* Phone: sit the sheet near the bottom so the actions are in thumb reach,
     with a 5% gap above the screen edge (or the home indicator, if taller). */
  @media (max-width: 860px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,tc=s.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Ys.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${$s} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,nc=s.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,rc=s.div`
  display: flex;
  flex-shrink: 0;
  padding: 28px 40px 0;

  @media (max-width: 480px) {
    padding: 20px 20px 0;
  }
`,ic=s.div`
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
`,ac=s.span`
  display: inline-flex;
  color: ${$.logoFg};

  svg {
    width: 45px;
    height: 45px;
  }
`,oc=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,sc=s.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,cc=s.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,lc=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,uc=s.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,dc=s.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${Ys.white};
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
`,fc=s.button`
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
`,pc=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,mc=s.button`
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
`,hc=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${Ys.white};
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
`,gc=s.div`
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
`,_c=s.div`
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
`,vc=s(_c)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,yc=s.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,bc=s.div`
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: 100%;
  max-width: 880px;
  min-height: 480px;
  box-sizing: border-box;
  background: ${Ys.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${({$exiting:e})=>e?`none`:t`${$s} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both`};
  opacity: ${({$exiting:e})=>+!e};
  transform: ${({$exiting:e})=>e?`translateY(10px) scale(0.985)`:`none`};
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: ${({$exiting:e})=>e?`none`:`auto`};

  @media (max-width: 860px) {
    flex-direction: column;
    max-width: 600px;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,xc=s.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  flex: 1;
  min-width: 0;
  padding: 32px 40px 40px;
  box-sizing: border-box;

  @media (max-width: 860px) {
    padding: 0;
  }
`,Sc=s.div`
  display: contents;

  @media (max-width: 860px) {
    display: none;
  }
`,Cc=s.aside`
  position: relative;
  flex: 0 0 392px;
  width: 392px;
  min-width: 392px;
  align-self: stretch;
  box-sizing: border-box;
  border-left: 1px solid #d8dcde;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({$done:e})=>e?`#f0f3e3`:`#e4eaf6`};
  transition: background-color 360ms cubic-bezier(0.16, 1, 0.3, 1);
`,wc=s.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Ys.black};
`,Tc=s.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,Ec=c`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Dc=s.li`
  display: flex;
  align-items: center;
  gap: 12px;
  visibility: ${({$visible:e})=>e?`visible`:`hidden`};
  animation: ${({$visible:e})=>e?t`${Ec} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both`:`none`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Oc=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,kc=c`
  to { transform: rotate(360deg); }
`,Ac=s.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${$.spinnerTrack};
  border-top-color: ${$.successFg};
  animation: ${kc} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,jc=s.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,Mc=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};
`;function Nc({onComplete:e}){let t=Xs,[n,r]=(0,P.useState)(()=>t.map(()=>`hidden`)),[i,a]=(0,P.useState)(!1),o=(0,P.useRef)(e);(0,P.useEffect)(()=>{o.current=e}),(0,P.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:n,revealStagger:i,spin:s,hold:c}=e?Zs.reduced:Zs.normal;r(t.map(()=>`hidden`));let l=[];t.forEach((e,t)=>{let a=n+t*i;l.push(setTimeout(()=>{r(e=>{let n=[...e];return n[t]=`loading`,n})},a)),l.push(setTimeout(()=>{r(e=>{let n=[...e];return n[t]=`done`,n})},a+s))});let u=n+(t.length-1)*i+s,d=e?0:c;return l.push(setTimeout(()=>{a(!0)},u)),l.push(setTimeout(()=>{o.current?.()},u+d)),()=>l.forEach(clearTimeout)},[]);let s=n.reduce((e,t,n)=>t===`hidden`?e:n,-1),c=s>=0?t[s]:null;return(0,F.jsxs)(bc,{role:`dialog`,"aria-labelledby":`trial-loading-title`,"aria-busy":`true`,$exiting:i,children:[(0,F.jsxs)(xc,{children:[(0,F.jsx)(ac,{"aria-hidden":`true`,children:(0,F.jsx)(ze,{})}),(0,F.jsx)(wc,{id:`trial-loading-title`,children:`Setting up your Zendesk trial`}),(0,F.jsx)(Tc,{children:t.map((e,t)=>{let r=n[t]!==`hidden`;return(0,F.jsxs)(Dc,{$visible:r,"aria-hidden":!r,children:[(0,F.jsx)(Oc,{"aria-hidden":`true`,children:n[t]===`done`?(0,F.jsx)(jc,{children:(0,F.jsx)(Ee,{})}):(0,F.jsx)(Ac,{})}),(0,F.jsx)(Mc,{children:e.label})]},e.label)})})]}),(0,F.jsx)(Sc,{children:s<2?(0,F.jsx)(Cc,{$done:s>=0&&n[s]===`done`,"aria-label":`Task preview`,children:(0,F.jsx)(Js,{revealExtraRows:s>=1,itemDuration:Zs.normal.spin,firstItemAt:Zs.normal.initialDelay})}):(0,F.jsx)(Ho,{taskId:c?.visual??null,active:!!c,done:s>=0&&n[s]===`done`,forceDirection:1,fixedSide:!0,revealMs:Zs.normal.spin})})]})}function Pc({onComplete:e,onSkip:t}){let[n,r]=(0,P.useState)(`joescoffee.com`),[i,a]=(0,P.useState)(`welcome`),o=()=>{n.trim()&&a(`loading`)};return i===`loading`?(0,Ve.createPortal)((0,F.jsx)(ec,{children:(0,F.jsx)(Nc,{onComplete:e})}),document.body):(0,Ve.createPortal)((0,F.jsx)(ec,{children:(0,F.jsxs)(tc,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,F.jsxs)(nc,{children:[(0,F.jsx)(rc,{children:(0,F.jsx)(ac,{"aria-hidden":`true`,children:(0,F.jsx)(ze,{})})}),(0,F.jsxs)(ic,{children:[(0,F.jsxs)(oc,{children:[(0,F.jsx)(sc,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,F.jsx)(vc,{children:(0,F.jsx)(yc,{src:De,alt:`Two people smiling while looking at a phone together`})}),(0,F.jsx)(cc,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,F.jsxs)(lc,{children:[(0,F.jsx)(uc,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,F.jsx)(dc,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),o())},autoFocus:!0}),(0,F.jsx)(fc,{type:`button`,children:`Add content manually`})]})]}),(0,F.jsxs)(pc,{children:[(0,F.jsx)(mc,{type:`button`,onClick:t,children:`Skip`}),(0,F.jsx)(hc,{type:`button`,onClick:o,children:`Next`})]})]}),(0,F.jsx)(gc,{children:(0,F.jsx)(_c,{children:(0,F.jsx)(yc,{src:De,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Fc={...o,borderRadii:{...o.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Ic(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Lc=i`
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
`,Rc=s.a`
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
`,zc=s.div`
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
`,Bc=s.header`
  flex-shrink: 0;
  max-width: 100%;
`,Vc=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,Hc=s.nav`
  display: flex;
  flex-shrink: 0;
`,Uc=s.main`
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
`;function Wc(){let e=new URLSearchParams(window.location.search).get(`modal`),[t,n]=(0,P.useState)(0),[r,i]=(0,P.useState)(`admin-center`),[a,o]=(0,P.useState)(!1),[s,c]=Oe(e===`ask-agent`?`launchpad`:`welcome`),[l,u]=(0,P.useState)(0),[d,p]=(0,P.useState)(!1),[m,h]=(0,P.useState)(0),[g,_]=(0,P.useState)(null),[v,y]=(0,P.useState)(!0),[b,x]=(0,P.useState)(!1),S=(0,P.useRef)(null),C=(0,P.useRef)(null),w=e=>{i(e),n(0),o(!1)},T=()=>{p(!1),c(`launchpad`),u(e=>e+1)},ee=()=>{c(`launchpad`),p(!0)},E=()=>{p(!1)},D=()=>{h(e=>e+1),y(!1),x(!0)};(0,P.useLayoutEffect)(()=>{if(!b)return;x(!1);let e=S.current,t=C.current;if(!e||!t||Ic()){p(!1),y(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),p(!1)},[b]);let O=(0,P.useCallback)(()=>{_(null),y(!0)},[]);return(0,F.jsxs)(f,{theme:Fc,children:[(0,F.jsx)(Lc,{}),(0,F.jsxs)(zc,{children:[(0,F.jsx)(Rc,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,F.jsx)(Bc,{children:(0,F.jsx)(ge,{currentProduct:r,onProductChange:w})}),(0,F.jsxs)(Vc,{children:[(0,F.jsxs)(Hc,{"aria-label":`Admin Center`,children:[(0,F.jsx)(ve,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,F.jsx)(le,{}),r===`ai-agents`&&a&&(0,F.jsx)(re,{})]}),(0,F.jsx)(Uc,{id:`launchpad-main`,tabIndex:-1,children:(()=>{switch(s){case`welcome`:return(0,F.jsx)(Pc,{onComplete:ee,onSkip:T},l);case`post-trial`:return(0,F.jsx)(Cs,{},l);default:return(0,F.jsx)(Wo,{dropInKey:m,topSectionReady:v,firstSlotRef:C,welcomeActive:d,initialModal:e},l)}})()})]}),d&&(0,F.jsx)(di,{onClose:E,onComplete:D,cardRef:S,doneCard:Uo,doneWidth:732}),g&&(0,F.jsx)(xe,{source:g.source,target:g.target,onDone:O,children:(0,F.jsx)(Uo,{})})]})]})}(0,Be.createRoot)(document.getElementById(`root`)).render((0,F.jsxs)(P.StrictMode,{children:[(0,F.jsx)(Wc,{}),(0,F.jsx)(d,{})]}));