import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,A as n,B as r,Bt as i,C as a,D as o,E as s,F as c,Ft as l,G as u,H as d,I as f,It as p,L as m,M as h,N as g,Nt as _,O as v,P as y,Pt as b,R as x,S,T as C,U as w,V as T,Vt as ee,W as E,Z as D,a as O,c as te,d as ne,et as k,f as A,ft as j,gt as M,ht as N,j as re,jt as ie,k as ae,l as oe,mt as se,o as ce,pt as le,r as ue,rt as de,s as fe,tt as pe,u as me,w as he,z as P}from"./LaunchpadMainContent-B5wAvUhx.js";import{a as ge,i as _e,n as ve,o as ye,r as be,s as xe,t as Se}from"./v2-launchpad-illustration-iVsr2O6e.js";import{t as Ce}from"./v5-idle-visual-CDgf57ef.js";import{n as we,t as Te}from"./v6-ai-glow-open-BvWGDslq.js";import{t as Ee}from"./zendesk-stroke-Mnuk57Vx.js";var F=e(ee(),1),De=e(i(),1),I=M(),L=ie,R={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Oe=_`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,ke=_`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Ae=_`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,je=_`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Me=_`
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ne=p.div`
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
  animation: ${({$closing:e,$instant:t,$slowEnter:n})=>e?l`
          ${ke} 0.24s ease-in both
        `:t?`none`:n?l`
              ${Oe} 0.7s ease-out both
            `:l`
              ${Oe} 0.24s ease-out both
            `};

  @media (max-width: 768px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Pe=p.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${L.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e,$slowEnter:t})=>e?l`
          ${je} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:t?l`
            ${Me} 0.85s cubic-bezier(0.22, 1, 0.36, 1) both
          `:l`
            ${Ae} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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

  ${({$fill:e})=>e&&l`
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
`,z=p.button`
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
  color: ${L.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,Fe=240;function B({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1,slowEnter:o=!1,fill:s=!1}){let[c,l]=(0,F.useState)(!1),u=e=>{let r=e===`complete`;l(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Fe),!0))};return(0,F.useEffect)(()=>{let e=e=>{e.key===`Escape`&&u()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,De.createPortal)((0,I.jsx)(Ne,{$closing:c,$instant:a,$slowEnter:o,onMouseDown:u,children:(0,I.jsx)(Pe,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:c,$slowEnter:o,$fill:s,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(u):r})}),document.body)}var V=p.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${R.titleFg};
`,H=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,Ie=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${R.headerBg};
  border-bottom: 1px solid ${R.cardBorder};
`,Le=p.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||R.azureBg};
  color: ${L.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,Re=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,U=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||R.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||R.emphasisFg};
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
`,W=p.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${R.primaryFg};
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
`,G=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: ${({$singleRow:e})=>e?`nowrap`:`wrap`};
  gap: ${({$singleRow:e})=>e?`8px`:`12px`};
  padding: 20px;
  background: ${L.white};
  border-top: 1px solid ${R.subtleBorder};
  flex-shrink: 0;

  @media (max-width: 640px) {
    ${({$singleRow:e})=>e&&l`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,ze=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${R.emphasisFg};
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
`,Be=p.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,Ve=p.span`
  @media (max-width: 640px) {
    display: none;
  }
`,He=p.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,Ue=p.button`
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
`,We=p(Ue)`
  border: none;
  background: transparent;
  color: ${R.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ge=p(Ue)`
  border: none;
  background: ${R.emphasisFg};
  color: ${L.white};

  &:hover {
    opacity: 0.9;
  }
`;p.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${R.purpleBg};
  overflow-y: auto;
`,p.div`
  display: flex;
  flex-direction: column;
  background: ${L.white};
  border: 1px solid ${R.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var Ke=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${L.grey[900]};
`,qe=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Je=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${R.cardBorder};
  border-radius: 4px;
  background: ${L.white};
`,Ye=p.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,Xe=p(m)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${R.successGreen};
`,Ze=p.button`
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
  color: ${L.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,Qe=p.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${R.primaryFg};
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
`,$e=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function et(){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ke,{children:`Start URLs`}),$e.map((e,t)=>(0,I.jsxs)(qe,{children:[(0,I.jsxs)(Je,{children:[(0,I.jsx)(Ye,{children:e}),(0,I.jsx)(Xe,{"aria-label":`Valid`})]}),(0,I.jsx)(Ze,{type:`button`,"aria-label":`Remove URL`,children:(0,I.jsx)(P,{})})]},t)),(0,I.jsxs)(Qe,{type:`button`,children:[(0,I.jsx)(x,{}),`Add URL`]})]})}var tt=p.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,nt=p.div`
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
`,rt=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${R.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,it=p.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${R.accentEmphasis};
  color: ${L.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,at=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,ot=p.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: ${({$wide:e})=>e?`none`:`370px`};
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${R.primaryFg}`:`1px solid ${R.subtleBorder}`};
  border-radius: ${({$selected:e,$accordion:t})=>e&&t?`8px 8px 0 0`:`8px`};
  border-bottom-width: ${({$selected:e,$accordion:t})=>e&&t?`0`:void 0};
  background: ${L.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,st=p.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 8px;
  color: ${R.bodyFg};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  transition: transform 0.16s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,ct=p.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,lt=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,ut=p.div`
  display: flex;
  flex-direction: column;
`,dt=p.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${R.primaryFg};
  border-top: 1px solid ${R.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${L.white};
  overflow: hidden;
`,ft=p.div`
  box-sizing: border-box;
  max-height: ${({$height:e})=>e?`none`:`220px`};
  height: ${({$height:e})=>e?`${e}px`:`auto`};
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,pt=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,mt=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ht=p.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,gt=p.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,_t=p.span`
  font-size: 12px;
  line-height: 16px;
  color: ${R.statusFg};
`,vt=p.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${L.white};
  border: 1px solid ${R.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,yt=p.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,bt=p.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?R.titleFg:R.bodyFg};
`;p.div`
  height: 20px;
`;var xt=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${R.headerBg};
  border-top: 1px solid ${R.subtleBorder};
`,St=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ct=p.button`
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
`,wt=p(Ct)`
  border: 1px solid ${R.dangerFg};
  background: transparent;
  color: ${R.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,Tt=p(Ct)`
  border: none;
  background: transparent;
  color: ${R.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Et=p(Ct)`
  border: none;
  background: ${R.successBg};
  color: ${L.white};

  &:hover {
    opacity: 0.9;
  }
`,Dt=p.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${R.inputFocusBorder};
  border-radius: 8px;
  background: ${L.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Ot=p.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${R.inputFocusBorder};
  border-radius: 8px;
  background: ${L.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,kt=_`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,At=_`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,jt=p.div`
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
  border: 1px solid ${R.cardBorder};
  border-radius: 16px;
  background: ${L.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?l`
          ${At} 0.22s ease-in both
        `:l`
          ${kt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Mt=p.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?R.successBg:L.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Nt=p.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?R.successBg:R.emphasisFg};
`,Pt=p.button`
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
  color: ${L.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,Ft=3200,It=220;function Lt({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,F.useState)(!1),a=e===`published`;return(0,F.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),Ft);return()=>window.clearTimeout(e)},[]),(0,F.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,It);return()=>window.clearTimeout(e)},[r,t]),(0,I.jsxs)(jt,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,I.jsx)(Mt,{$published:a,children:a?(0,I.jsx)(f,{}):(0,I.jsx)(c,{})}),(0,I.jsx)(Nt,{$published:a,children:a?`Article published`:n}),(0,I.jsx)(Pt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,I.jsx)(P,{})})]})}var Rt=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,zt=_`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Bt=_`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Vt=p.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?l`
          ${Bt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:l`
          ${zt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ht=p.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${R.bodyFg};
  text-align: center;
`,Ut=[{id:`a1`,title:`When can I visit in person?`,body:Rt,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],Wt={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function Gt(e,t){let n=Ut.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...Wt,published:!0}:{...Wt},...n]:n}function Kt(e,t){return t===`knowledge`?`a1`:e?Wt.id:`a1`}function qt(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function Jt(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function Yt({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:i=`articles`}){let a=(0,F.useRef)(Gt(n,i)),[o,s]=(0,F.useState)(a.current),[c,l]=(0,F.useState)(Kt(n,i)),[u,d]=(0,F.useState)(`next`),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(!1),[g,_]=(0,F.useState)(null),[v,y]=(0,F.useState)(0),b=(0,F.useRef)(null),x=(0,F.useRef)(null),S=(0,F.useRef)(null),C=(0,F.useCallback)(()=>p(null),[]),w=(0,F.useRef)(!1),T=(0,F.useRef)(null),ee=(0,F.useRef)(null);(0,F.useEffect)(()=>{if(w.current||!(o.length===0||o.every(e=>e.published)))return;w.current=!0,T.current={published:o.filter(e=>e.published).length,deleted:a.current.length-o.length};let e=window.setTimeout(()=>ee.current?.(`complete`),900);return()=>window.clearTimeout(e)},[o]);let E=o.findIndex(e=>e.id===c),O=o[E]||o[0],te=e=>{let t=o.findIndex(t=>t.id===e);t===-1||e===c||(d(t>E?`next`:`prev`),h(!1),l(e))},ne=e=>s(t=>t.map(t=>t.id===c?{...t,...e}:t)),A=()=>{s(e=>e.map(e=>e.id===c?{...e,published:!0}:e)),p(`published`);let e=[...o.slice(E+1),...o.slice(0,E)].find(e=>e.id!==c&&!e.published);if(e){let t=o.findIndex(t=>t.id===e.id);d(t>E?`next`:`prev`),h(!1),l(e.id)}},j=()=>{if(O?.type===`crawler`)return;p(`deleted`),h(!1);let e=o[E+1]||o[E-1]||null;d(o[E+1]?`next`:`prev`),s(e=>e.filter(e=>e.id!==c)),e&&l(e.id)},M=i===`knowledge`;(0,F.useEffect)(()=>{if(!M)return;let e=b.current;if(!e)return;let t=e.clientHeight,n=new ResizeObserver(()=>{let n=e.clientHeight;Math.abs(n-t)<1||(t=n,y(e=>e+1))});return n.observe(e),()=>n.disconnect()},[M]),(0,F.useLayoutEffect)(()=>{if(!M)return;let e=b.current;if(!e)return;let t=[...e.querySelectorAll(`[data-accordion-item]`)],n=t.findIndex(e=>e.dataset.articleId===c),r=t[n],i=r?.querySelector(`[data-article-body]`);if(!r||!i||n<0)return;let a=n>0?t[n-1]:null,o=n<t.length-1?t[n+1]:null,s=e.querySelector(`[data-accordion-list]`),l=s&&parseFloat(getComputedStyle(s).rowGap)||0,u=e.closest(`[role="dialog"]`)?.querySelector(`[aria-label="Close"]`),d=e.getBoundingClientRect().top,f=u?Math.max(16,Math.round(u.getBoundingClientRect().bottom-d+8)):16,p=r.getBoundingClientRect().height-i.getBoundingClientRect().height,m=a?a.getBoundingClientRect().height:0,h=o?o.getBoundingClientRect().height:0,g;if(a){let t=l+(o?l:0);g=e.clientHeight-f-16-m-h-t-p}else{let t=r.getBoundingClientRect().top-d+e.scrollTop,n=o?l:0;g=e.clientHeight-16-t-h-n-p}let v=Math.max(120,Math.round(g));i.style.height=`${v}px`,i.style.maxHeight=`none`,_(e=>e===v?e:v);let y=x.current!==null&&x.current!==c;y&&(S.current=null),x.current=c;let C=0;if(a){let t=a.getBoundingClientRect().top-e.getBoundingClientRect().top;C=Math.max(0,Math.round(e.scrollTop+t-f))}if(Math.abs(e.scrollTop-C)<2||!y&&S.current===C)return;S.current=C;let w=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:C,behavior:y&&!w?`smooth`:`auto`})},[M,c,v]);let N=M?r:k,re=M?o.filter(e=>e.type!==`crawler`):o,ie=(e,{accordion:t=!1}={})=>(0,I.jsxs)(ot,{type:`button`,$selected:e.id===c,$compactGap:M,$wide:t,$accordion:t,"aria-expanded":t?e.id===c:void 0,onClick:()=>te(e.id),children:[(0,I.jsx)(Le,{$bg:e.type===`crawler`?R.azureBg:R.greyIconBg,children:e.type===`crawler`?(0,I.jsx)(pe,{}):(0,I.jsx)(N,{})}),(0,I.jsxs)(pt,{children:[(0,I.jsx)(mt,{children:e.title}),(0,I.jsxs)(ht,{children:[(0,I.jsx)(gt,{$published:Jt(e,i)}),(0,I.jsx)(_t,{children:qt(e,i)})]})]}),t&&(0,I.jsx)(st,{$open:e.id===c,"aria-hidden":`true`,children:(0,I.jsx)(de,{})})]},e.id);return(0,I.jsx)(B,{width:M?640:1024,fill:M,onClose:e,onComplete:()=>t?.(T.current),labelledBy:`review-articles-title`,children:e=>(ee.current=e,(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),M?(0,I.jsxs)(ct,{ref:b,children:[(0,I.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,I.jsx)(V,{id:`review-articles-title`,children:`Review knowledge`}),(0,I.jsx)(H,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,I.jsx)(lt,{"data-accordion-list":!0,children:re.map(e=>{let t=e.id===c;return(0,I.jsxs)(ut,{"data-accordion-item":!0,"data-article-id":e.id,children:[ie(e,{accordion:!0}),t&&(0,I.jsxs)(dt,{children:[(0,I.jsx)(ft,{"data-article-body":!0,$height:g,children:e.type===`crawler`?(0,I.jsx)(et,{}):(0,I.jsx)(bt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,I.jsxs)(xt,{children:[(0,I.jsx)(wt,{type:`button`,onClick:j,children:`Archive`}),(0,I.jsx)(St,{children:(0,I.jsx)(Et,{type:`button`,onClick:A,children:`Publish`})})]}),f&&(0,I.jsx)(Lt,{variant:f,removedLabel:`Article archived`,onDismiss:C},`${f}-${c}`)]})]},e.id)})})]}):(0,I.jsxs)(tt,{children:[(0,I.jsxs)(nt,{children:[(0,I.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,I.jsx)(V,{id:`review-articles-title`,children:M?`Review knowledge`:`Review articles`}),(0,I.jsx)(H,{children:M?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,I.jsx)(at,{children:o.map(e=>ie(e))})]}),(0,I.jsxs)(rt,{children:[(0,I.jsx)(it,{children:O?.type===`crawler`?`Crawler content`:`Article content`}),(0,I.jsxs)(vt,{children:[O?(0,I.jsx)(Vt,{$direction:u,children:O.type===`crawler`?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Ie,{children:[(0,I.jsx)(Le,{$bg:R.azureBg,$size:40,$icon:16,children:(0,I.jsx)(pe,{})}),(0,I.jsx)(Re,{children:O.title})]}),(0,I.jsx)(yt,{children:(0,I.jsx)(et,{})}),(0,I.jsx)(xt,{children:(0,I.jsx)(St,{style:{marginLeft:`auto`},children:(0,I.jsx)(Et,{type:`button`,onClick:A,children:`Done`})})})]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Ie,{children:[(0,I.jsx)(Le,{$bg:R.azureBg,$size:40,$icon:16,children:(0,I.jsx)(N,{})}),!M&&m?(0,I.jsx)(Dt,{"aria-label":`Article title`,value:O.title,onChange:e=>ne({title:e.target.value})}):(0,I.jsx)(Re,{children:O.title})]}),(0,I.jsx)(yt,{children:!M&&m?(0,I.jsx)(Ot,{"aria-label":`Article body`,value:O.body,onChange:e=>ne({body:e.target.value})}):(0,I.jsx)(bt,{style:{whiteSpace:`pre-wrap`},children:O.body})}),(0,I.jsxs)(xt,{children:[(0,I.jsx)(wt,{type:`button`,onClick:j,children:M?`Archive`:`Delete`}),(0,I.jsxs)(St,{children:[!M&&(0,I.jsx)(Tt,{type:`button`,onClick:()=>h(e=>!e),children:m?`Done`:`Edit`}),(0,I.jsx)(Et,{type:`button`,onClick:A,children:`Publish`})]})]})]})},c):(0,I.jsx)(Ht,{children:`All articles reviewed.`}),f&&(0,I.jsx)(Lt,{variant:f,removedLabel:M?`Article archived`:`Article deleted`,onDismiss:C},`${f}-${c}`)]})]})]}),(0,I.jsx)(G,{$singleRow:M,children:M?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(ze,{type:`button`,onClick:e,children:`Close`}),(0,I.jsxs)(Be,{children:[(0,I.jsxs)(W,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,I.jsx)(Ve,{children:`Edit in Knowledge admin`}),(0,I.jsx)(He,{children:`Edit`}),(0,I.jsx)(D,{})]}),(0,I.jsxs)(U,{type:`button`,onClick:e,children:[(0,I.jsx)(Ve,{children:`Test your AI agent again`}),(0,I.jsx)(He,{children:`Test AI agent`})]})]})]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(W,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,I.jsx)(D,{})]}),(0,I.jsx)(U,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var Xt=p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${R.blueBg};
  border-bottom: 1px solid ${R.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,Zt=p.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${R.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,Qt=_`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,$t=_`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,en=40,tn=320,nn=90,rn=p.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${Qt} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${en}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,an=p.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${R.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${L.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,on=p.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,sn=p.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${R.agentLabelFg};
`,cn=p.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${L.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.agentBubbleFg};
`,ln=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,un=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${R.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${R.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${$t} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>tn+e*nn}ms;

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
`,dn=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,fn=p.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 2px solid ${R.inputFocusBorder};
  border-radius: 30px;
  background: ${L.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.inputPlaceholderFg};
`,pn=p.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${R.emphasisFg};
  color: ${L.white};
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
`,mn=[`Do you accept used returns?`,`How do I start an exchange?`],hn=`Hi Maya — thanks for reaching out. I checked order #1842 and your two bags of house blend are packed at our Buda roastery. They ship today, and you’ll get a tracking email as soon as the carrier scans the box. If you’d rather pick them up, we can hold the order for Thursday office hours or a Friday appointment. Just say which you prefer and I’ll set it up.

Thanks,
Joe the Coffee Guy`,gn=p.span`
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
`,_n=p(dn)`
  align-items: flex-end;
`,vn=p.textarea`
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
  height: auto;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px solid ${R.inputFocusBorder};
  border-radius: 20px;
  background: ${L.white};
  color: ${R.agentBubbleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  resize: none;

  &:focus {
    outline: none;
  }
`;function yn(){return(0,I.jsxs)(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[(0,I.jsx)(`circle`,{cx:`20`,cy:`20`,r:`20`,fill:`#f3d5c4`}),(0,I.jsx)(`circle`,{cx:`20`,cy:`16`,r:`7`,fill:`#e2b394`}),(0,I.jsx)(`path`,{d:`M8 36c2.2-7 7-10 12-10s9.8 3 12 10`,fill:`#c98462`}),(0,I.jsx)(`path`,{d:`M13 15c1.2-3 3.4-4.5 7-4.5 2.2 0 4 .6 5.4 1.8`,fill:`#3d2a22`}),(0,I.jsx)(`circle`,{cx:`17.2`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`}),(0,I.jsx)(`circle`,{cx:`22.6`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`})]})}function bn({onClose:e}){let[t,n]=(0,F.useState)(hn),r=(0,F.useRef)(null);return(0,F.useLayoutEffect)(()=>{let e=r.current;e&&(e.style.height=`auto`,e.style.height=`${e.scrollHeight}px`)},[t]),(0,I.jsx)(B,{width:544,onClose:e,labelledBy:`example-ticket-title`,fill:!0,children:e=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),(0,I.jsxs)(Xt,{children:[(0,I.jsx)(V,{id:`example-ticket-title`,children:`We created an example customized ticket`}),(0,I.jsx)(H,{children:`Respond like an agent with our copilot assist.`})]}),(0,I.jsxs)(Zt,{children:[(0,I.jsxs)(rn,{children:[(0,I.jsx)(gn,{children:(0,I.jsx)(yn,{})}),(0,I.jsxs)(on,{children:[(0,I.jsx)(sn,{children:`Customer Ticket`}),(0,I.jsx)(cn,{children:`Hi, I ordered two bags of the house blend yesterday for our office (order #1842) and tracking still says it hasn't shipped. We're in Buda — could I pick it up instead?`})]})]}),(0,I.jsxs)(_n,{children:[(0,I.jsx)(vn,{ref:r,"aria-label":`Copilot suggested reply`,spellCheck:!1,value:t,onChange:e=>n(e.target.value)}),(0,I.jsx)(pn,{type:`button`,children:`Send`})]})]}),(0,I.jsx)(G,{style:{justifyContent:`flex-end`},children:(0,I.jsx)(U,{type:`button`,onClick:e,children:`Done`})})]})})}function xn({onClose:e}){return(0,I.jsx)(B,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),(0,I.jsxs)(Xt,{children:[(0,I.jsx)(V,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,I.jsx)(H,{children:`The more knowledge, the more it can answer.`})]}),(0,I.jsxs)(Zt,{children:[(0,I.jsxs)(rn,{children:[(0,I.jsx)(an,{"aria-hidden":`true`}),(0,I.jsxs)(on,{children:[(0,I.jsx)(sn,{children:`AI agent`}),(0,I.jsx)(cn,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,I.jsx)(ln,{children:mn.map((e,t)=>(0,I.jsx)(un,{type:`button`,$index:t,children:e},e))}),(0,I.jsxs)(dn,{children:[(0,I.jsx)(fn,{children:`Ask AI agent a question`}),(0,I.jsx)(pn,{type:`button`,children:`Send`})]})]}),(0,I.jsxs)(G,{children:[(0,I.jsxs)(W,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,I.jsx)(D,{})]}),(0,I.jsx)(U,{type:`button`,onClick:e,children:`Done`})]})]})})}var Sn=p.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Cn=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,wn=p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,Tn=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,En=p.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${L.grey[100]};
  border-radius: 4px;
`,Dn=p.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,On=p.div`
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
`,kn=p.div`
  padding-left: 28px;
`;function An({onClose:e}){let[t,n]=(0,F.useState)(`gmail`),[r,i]=(0,F.useState)(!0);return(0,I.jsx)(B,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),(0,I.jsxs)(Sn,{children:[(0,I.jsxs)(Cn,{children:[(0,I.jsx)(V,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,I.jsx)(H,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,I.jsxs)(wn,{children:[(0,I.jsx)(Tn,{children:`Choose your support email provider`}),(0,I.jsxs)(En,{children:[(0,I.jsxs)(Dn,{children:[(0,I.jsx)(w,{children:(0,I.jsx)(T,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,I.jsx)(E,{children:`Gmail`})})}),t===`gmail`&&(0,I.jsx)(kn,{children:(0,I.jsx)(w,{children:(0,I.jsx)(d,{checked:r,onChange:e=>i(e.target.checked),children:(0,I.jsx)(E,{children:`Create tickets from last 50 emails`})})})})]}),(0,I.jsx)(On,{children:(0,I.jsx)(`img`,{src:C,alt:``})})]}),(0,I.jsxs)(En,{children:[(0,I.jsx)(Dn,{children:(0,I.jsx)(w,{children:(0,I.jsx)(T,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,I.jsx)(E,{children:`Microsoft Exchange`})})})}),(0,I.jsx)(On,{children:(0,I.jsx)(`img`,{src:he,alt:``})})]}),(0,I.jsx)(En,{children:(0,I.jsx)(Dn,{children:(0,I.jsx)(w,{children:(0,I.jsxs)(T,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,I.jsx)(E,{children:`Another email`}),(0,I.jsx)(u,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,I.jsxs)(G,{children:[(0,I.jsx)(We,{type:`button`,onClick:e,children:`Close`}),(0,I.jsx)(Ge,{type:`button`,onClick:e,children:`Next`})]})]})})}var jn=p.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Mn=p.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Nn=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Pn=p.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Fn=p.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${L.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,In=p.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${L.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Ln=p.button`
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
`,Rn=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`;function zn({onClose:e}){return(0,I.jsx)(B,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),(0,I.jsxs)(jn,{children:[(0,I.jsxs)(Cn,{children:[(0,I.jsx)(V,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,I.jsx)(H,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,I.jsxs)(Mn,{children:[(0,I.jsxs)(Nn,{children:[(0,I.jsx)(Rn,{children:`Send an email invite`}),(0,I.jsx)(Fn,{type:`email`,"aria-label":`Send an email invite`})]}),(0,I.jsxs)(Nn,{children:[(0,I.jsxs)(Pn,{children:[(0,I.jsx)(Rn,{children:`Give them a role`}),(0,I.jsx)(c,{"aria-hidden":`true`,width:16,height:16})]}),(0,I.jsxs)(In,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,I.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,I.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,I.jsx)(Ln,{type:`button`,children:`+ Add`})]})]}),(0,I.jsxs)(G,{children:[(0,I.jsx)(We,{type:`button`,onClick:e,children:`Close`}),(0,I.jsx)(Ge,{type:`button`,onClick:e,children:`Invite`})]})]})})}var Bn={primary:`#191919`,desc:`#797979`},Vn=p.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,Hn=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,Un=p.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${R.titleFg};
`,Wn=p.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,Gn=p.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${R.cardBorder};
  border-radius: 8px;
  background: ${L.white};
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
`,Kn=p.div`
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
    color: ${R.titleFg};
  }
`,qn=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,Jn=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${Bn.primary};
`,Yn=p.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Bn.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,Xn=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${L.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,Zn=p.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,Qn=p.button`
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
`,$n=p(Qn)`
  border: none;
  background: transparent;
  color: ${R.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,er=p(Qn)`
  border: none;
  background: ${R.emphasisFg};
  color: ${L.white};

  &:hover {
    opacity: 0.9;
  }
`,tr=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:n},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:ae},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:v},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:o},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:s}];function nr({onClose:e}){return(0,I.jsx)(B,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),(0,I.jsxs)(Vn,{children:[(0,I.jsxs)(Hn,{children:[(0,I.jsx)(Un,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,I.jsx)(H,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,I.jsx)(Wn,{children:tr.map(e=>(0,I.jsxs)(Gn,{type:`button`,children:[(0,I.jsx)(Kn,{children:e.icon===`file`?(0,I.jsx)(k,{"aria-hidden":`true`}):(0,I.jsx)(`img`,{src:e.img,alt:``})}),(0,I.jsxs)(qn,{children:[(0,I.jsx)(Jn,{children:e.title}),(0,I.jsx)(Yn,{children:e.desc})]})]},e.id))})]}),(0,I.jsxs)(Xn,{children:[(0,I.jsx)($n,{type:`button`,onClick:e,children:`Cancel`}),(0,I.jsxs)(Zn,{children:[(0,I.jsxs)(W,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,I.jsx)(D,{})]}),(0,I.jsx)(er,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var rr=544,ir=433,ar=433,or=866,K=`cubic-bezier(0.16, 1, 0.3, 1)`,sr=1e3,cr=620,lr=_`
  0% {
    opacity: 1;
    transform: translate3d(0, -12px, 0) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx), 420px, 0) rotate(var(--rot));
  }
`,ur=p.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  border-radius: inherit;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`,dr=p.span`
  position: absolute;
  top: -8px;
  left: ${({$left:e})=>e}%;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>Math.round(e*.55)}px;
  border-radius: ${({$round:e})=>e?`50%`:`2px`};
  background: ${({$color:e})=>e};
  --dx: ${({$dx:e})=>e}px;
  --rot: ${({$rot:e})=>e}deg;
  animation: ${lr} ${({$duration:e})=>e}ms cubic-bezier(0.22, 0.61, 0.36, 1)
    ${({$delay:e})=>e}ms both;
`,fr=[`#037f52`,`#1f73b7`,`#8d59b1`,`#d93f4c`,`#f5c518`,`#2f3130`];function pr(){let e=(0,F.useMemo)(()=>Array.from({length:36},(e,t)=>({id:t,left:(t*17+7)%100,size:6+t%5,color:fr[t%fr.length],delay:t%8*40,duration:1400+t%6*180,dx:(t%9-4)*18,rot:(t%2==0?1:-1)*(180+t%5*40),round:t%3==0})),[]);return(0,I.jsx)(ur,{"aria-hidden":`true`,children:e.map(e=>(0,I.jsx)(dr,{$left:e.left,$size:e.size,$color:e.color,$delay:e.delay,$duration:e.duration,$dx:e.dx,$rot:e.rot,$round:e.round},e.id))})}var mr=_`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,hr=p.div`
  width: 100%;
  animation: ${mr} 0.32s ${K} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,gr=p.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,_r=p.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?ir:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${L.white};
  border-right: 1px solid ${R.subtleBorder};
  transition: width 0.44s ${K}, opacity 0.32s ${K},
    transform 0.44s ${K};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${R.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,vr=p.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${ir}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,yr=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,br=p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,xr=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,Sr=p.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Cr=p.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${R.subtleBorder};
  background: ${L.white};
`,wr=p.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Tr=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,Er=p.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${L.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,Dr=p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Or=p.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${R.subtleBorder};
  border-radius: 12px;
  background: ${L.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,kr=p.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,Ar=p.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,jr=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Mr=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.titleFg};
`,Nr=p.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${R.titleFg};
`,Pr=p.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${R.emphasisFg};
  color: ${L.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Fr=p.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${R.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${R.emphasisFg};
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
`,Ir=p(Xt)`
  gap: 4px;
`,Lr=_`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Rr=_`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,zr=p(rn)`
  animation: ${Lr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${en}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Br=p.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${Rr} 0.4s ${K} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vr=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?ar:rr}px;
  transition: width 0.44s ${K};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Hr=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${R.blueBg};
  min-height: 560px;
`,Ur=p.div`
  padding: 40px 24px 0;
`,Wr=p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${L.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,Gr=p.div`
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
`,Kr=p(Zt)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${K};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,qr=p(H)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${K}, transform 0.32s ${K};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Jr=p.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${K};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Yr=p.div`
  overflow: hidden;
  min-height: 0;
`,Xr=p.div`
  flex: 1 1 auto;
  min-height: 12px;
`,Zr=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,Qr=p(un)`
  animation-delay: ${({$index:e})=>e*nn}ms;
`,$r=520,ei=600,ti=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:g},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:h},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:re}];function ni({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i,profile:a}){let[o,s]=(0,F.useState)(!1),[c,l]=(0,F.useState)(`professional`),[u,d]=(0,F.useState)(!1),[f,p]=(0,F.useState)(!1),[m,h]=(0,F.useState)(!0),[g,_]=(0,F.useState)(!1),v=(0,F.useRef)(0),b=a?.suggestedQuestions?.length?a.suggestedQuestions:mn,x=a?.agentName||`AI agent`,S=a?.agentGreeting||`Hi there. Got a question? I’m here to help.`,C=`We gave it starting info from ${a?.host||`your website`}. Ask it a question!`;return(0,F.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,F.useEffect)(()=>{if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){h(!1);return}let e=window.setTimeout(()=>h(!1),2600);return()=>window.clearTimeout(e)},[]),(0,F.useEffect)(()=>{if(g)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){d(!0),p(!0);return}d(!1),p(!1);let e=[window.setTimeout(()=>d(!0),$r),window.setTimeout(()=>p(!0),ei)];return()=>e.forEach(e=>window.clearTimeout(e))},[g]),(0,I.jsx)(B,{width:g?i??sr:o?or:rr,onClose:e,labelledBy:o?`welcome-agent-customize-title`:`welcome-agent-title`,instantOverlay:!0,slowEnter:!0,children:e=>{let i=()=>{_(e=>e||(v.current=window.setTimeout(()=>t?.(),cr),!0))};return g?(0,I.jsx)(hr,{ref:n,children:r?(0,I.jsx)(r,{}):(0,I.jsx)(O,{})}):(0,I.jsxs)(I.Fragment,{children:[m?(0,I.jsx)(pr,{}):null,(0,I.jsx)(z,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,I.jsx)(P,{})}),(0,I.jsxs)(gr,{children:[(0,I.jsxs)(_r,{$open:o,"aria-hidden":!o,children:[(0,I.jsxs)(vr,{children:[(0,I.jsxs)(yr,{children:[(0,I.jsx)(V,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,I.jsxs)(H,{children:[C,` You can edit anytime.`]})]}),(0,I.jsxs)(br,{children:[(0,I.jsx)(xr,{children:`Customize tone and voice`}),(0,I.jsxs)(Sr,{children:[(0,I.jsxs)(wr,{children:[(0,I.jsx)(Tr,{children:`AI agent name`}),(0,I.jsx)(Er,{children:x})]}),(0,I.jsxs)(wr,{$gap:12,children:[(0,I.jsx)(Tr,{children:`Conversation style`}),(0,I.jsx)(Dr,{children:ti.map(e=>(0,I.jsxs)(Or,{children:[(0,I.jsx)(kr,{"aria-hidden":`true`,children:(0,I.jsx)(Ar,{src:e.img,alt:``})}),(0,I.jsxs)(jr,{children:[(0,I.jsx)(Mr,{children:e.title}),e.sub&&(0,I.jsx)(Nr,{children:e.sub})]}),c===e.id?(0,I.jsxs)(Pr,{children:[(0,I.jsx)(y,{"aria-hidden":`true`}),`Selected`]}):(0,I.jsx)(Fr,{type:`button`,onClick:()=>l(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,I.jsx)(Cr,{children:(0,I.jsx)(U,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,I.jsx)(Vr,{$expanded:o,children:o?(0,I.jsxs)(Hr,{children:[(0,I.jsx)(Ur,{children:(0,I.jsx)(Wr,{children:`Ask your AI agent questions`})}),(0,I.jsxs)(Gr,{children:[(0,I.jsxs)(zr,{children:[(0,I.jsx)(an,{"aria-hidden":`true`}),(0,I.jsxs)(on,{children:[(0,I.jsx)(sn,{children:x}),(0,I.jsx)(cn,{children:S})]})]}),(0,I.jsx)(Xr,{"aria-hidden":`true`}),(0,I.jsx)(Jr,{$open:f,children:(0,I.jsx)(Yr,{children:(0,I.jsxs)(Br,{children:[(0,I.jsx)(Zr,{children:b.map((e,t)=>(0,I.jsx)(Qr,{type:`button`,$index:t,children:e},e))}),(0,I.jsxs)(dn,{children:[(0,I.jsx)(fn,{children:`Ask AI agent a question`}),(0,I.jsx)(pn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Ir,{children:[(0,I.jsx)(V,{id:`welcome-agent-title`,children:`Your agent is ready`}),(0,I.jsx)(qr,{$visible:u,"aria-hidden":!u,children:C})]}),(0,I.jsxs)(Kr,{$compact:!f,children:[(0,I.jsxs)(zr,{children:[(0,I.jsx)(an,{"aria-hidden":`true`}),(0,I.jsxs)(on,{children:[(0,I.jsx)(sn,{children:x}),(0,I.jsx)(cn,{children:S})]})]}),(0,I.jsx)(Xr,{"aria-hidden":`true`}),(0,I.jsx)(Jr,{$open:f,children:(0,I.jsx)(Yr,{children:(0,I.jsxs)(Br,{children:[(0,I.jsx)(Zr,{children:b.map((e,t)=>(0,I.jsx)(Qr,{type:`button`,$index:t,children:e},e))}),(0,I.jsxs)(dn,{children:[(0,I.jsx)(fn,{children:`Ask AI agent a question`}),(0,I.jsx)(pn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!o&&(0,I.jsxs)(G,{children:[(0,I.jsx)(W,{href:`#`,onClick:e=>{e.preventDefault(),s(!0)},children:`Customize tone and voice`}),(0,I.jsx)(U,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var ri=p.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;p.div`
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
`;var ii=p.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,ai=p.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;p.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,p.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${R.successBg};
  color: ${L.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.emphasisFg};
`;var oi=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${R.emphasisFg};
  color: ${L.white};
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
`,si=p.div`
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
`,ci=p.span`
  display: inline-flex;
  color: #03363d;

  svg {
    width: 45px;
    height: 45px;
  }
`,li=p.span`
  display: block;
  margin-top: 8px;
  font-size: 32px;
  line-height: 1;
`,ui=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;

  @media (max-width: 900px) {
    align-items: center;
  }
`,di=p(G)`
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
`,fi=p.img`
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
`;function pi({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,I.jsx)(B,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(ri,{children:[(0,I.jsxs)(si,{children:[(0,I.jsx)(ui,{children:(0,I.jsx)(ci,{"aria-hidden":`true`,children:(0,I.jsx)(Ee,{})})}),(0,I.jsxs)(V,{id:`v4-completion-title`,children:[`You've seen only some of what Zendesk can do`,` `,(0,I.jsx)(li,{role:`img`,"aria-label":`Celebrate`,children:`🎉`})]}),(0,I.jsx)(H,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,I.jsxs)(ii,{"aria-hidden":`true`,children:[(0,I.jsx)(ai,{}),(0,I.jsx)(fi,{src:a,alt:``})]})]}),(0,I.jsxs)(di,{children:[(0,I.jsx)(U,{type:`button`,onClick:e,children:`See plan options`}),(0,I.jsx)(oi,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var mi=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,hi=p.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${R.emphasisFg};
`,gi=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.emphasisFg};
`,_i=p.div`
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
`,vi=p.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?L.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,yi=p.div`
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
`,bi=p.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${R.emphasisFg};
`,xi=p.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,Si=p.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${R.emphasisFg};
`,Ci=p.div`
  font-size: 12px;
  line-height: 16px;
  color: ${R.emphasisFg};
`,wi=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${R.emphasisFg};
  color: ${L.white};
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
`,Ti=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.emphasisFg};
`,Ei=p.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Di=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.emphasisFg};
`,Oi=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,ki=p.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${R.emphasisFg};
`,Ai=p.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${R.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${R.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,ji=p.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,Mi=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${R.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ni=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Pi({onNotNow:e,onClose:t}){return(0,I.jsx)(B,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(mi,{children:[(0,I.jsx)(hi,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,I.jsx)(gi,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,I.jsx)(_i,{children:Ni.map(e=>(0,I.jsxs)(vi,{$recommended:e.recommended,children:[e.tag&&(0,I.jsx)(yi,{children:e.tag}),(0,I.jsx)(bi,{children:e.name}),(0,I.jsxs)(xi,{children:[(0,I.jsx)(Si,{children:e.price}),(0,I.jsxs)(Ci,{children:[`per agent / month`,(0,I.jsx)(`br`,{}),`billed annually`]})]}),(0,I.jsx)(wi,{type:`button`,children:`Select plan`}),(0,I.jsx)(Ti,{children:e.desc}),(0,I.jsx)(Ei,{}),(0,I.jsx)(Di,{children:e.featuresTitle}),(0,I.jsx)(Oi,{children:e.features.map(e=>(0,I.jsxs)(ki,{children:[e.ai&&(0,I.jsxs)(Ai,{children:[(0,I.jsx)(S,{}),`AI`]}),(0,I.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,I.jsxs)(ji,{children:[(0,I.jsx)(W,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,I.jsx)(Mi,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var q=ie,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Fi=q.white,Ii=q.white;q.white,q.white;var Y=`cubic-bezier(0.16, 1, 0.3, 1)`,Li=`cubic-bezier(0.33, 0, 0.2, 1)`,X=360,Ri=720,zi=1e3,Bi=216,Vi=392,Hi=`100%`,Ui=b`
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
`;_`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var Wi=_`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Gi=_`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ki=560,qi=_`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ji=_`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-6px) scale(0.99);
  }
`,Yi=_`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Xi=_`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Zi=_`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Qi=_`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,$i=_`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,ea=p.article`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${q.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px 8px;
  }
`,ta=p.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,na=p.section`
  margin-bottom: 24px;
`,ra=p.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ia=p(t)`
  width: 18px;
  height: 18px;
  color: ${J.accent};
  flex-shrink: 0;
`,aa=p.ul`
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
`,oa=p.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${J.emphasis};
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
`;function sa(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function ca({children:e}){let t=sa();return(0,I.jsx)(oa,{type:`button`,onMouseMove:t,children:e})}var la=p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${J.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function ua({children:e,icon:t,...n}){let r=sa();return(0,I.jsxs)(oa,{type:`button`,onMouseMove:r,...n,children:[t&&(0,I.jsx)(la,{children:(0,I.jsx)(t,{"aria-hidden":`true`})}),e]})}var da=p.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${q.white};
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
`;function fa({children:e,icon:t,...n}){return(0,I.jsxs)(da,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,I.jsx)(t,{"aria-hidden":`true`}),e]})}var pa=p.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  margin-bottom: 20px;
`,ma=p.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`,ha=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ga=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
`,_a=p.div`
  width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,va=p.div`
  height: 100%;
  background: ${J.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ya=p(N)`
  && {
    margin: 0;
    color: ${J.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,ba=p.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${q.white};
  border: 1px solid ${J.cardBorder};
  border-radius: 16px;
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,xa=p.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: min-content;
  display: flex;
  flex-direction: column;
  background: ${q.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
  }
`,Sa=p.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,Ca=p.div`
  position: absolute;
  left: 0;
  width: ${Hi};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Ii:Fi};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${X}ms ${Y},
    height ${X}ms ${Y};

  ${({$wiping:e})=>e&&l`
      animation: ${Wi} ${Ri}ms ${Li} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,wa=p.li`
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
    ${({$open:e})=>e?J.inputBorder:J.cardBorder};
  isolation: isolate;
  background: ${({$open:e,$done:t})=>e?t?J.green100:J.blue100:`transparent`};

  /* Closed rows stay opaque white so the glow cannot show through. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({$open:e})=>e?`transparent`:q.white};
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
`,Ta=p.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${Bi}px;
  height: ${Bi}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Ea=p.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${Bi}px;
  height: ${Bi}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Da=p.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${J.linkFg};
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
`,Oa=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${Gi} ${X}ms ${Y} both;

  @media (max-width: 480px) {
    padding-left: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ka=p.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${X}ms ${Y};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Aa=p.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 480px) {
    gap: 16px;
  }
`,ja=p.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${Gi} ${X}ms ${Y} both;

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
`,Ma=p.span`
  display: inline-flex;
  transition: transform ${X}ms ${Y};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Na=p.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&l`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Pa=p.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Fa=p.button`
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
    color: ${({$done:e})=>e?J.successFg:q.grey[600]};
  }

  ${({$done:e})=>e&&l`
      animation: ${$i} 0.32s ${Y} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Ia=p.button`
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
  color: ${q.grey[600]};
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
`,La=p.button`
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
`,Ra=p(La)`
  height: 40px;
  padding: 10px 16px;
  background: ${J.emphasis};
  color: ${q.white};
`,za=p(La)`
  background: transparent;
  color: ${J.emphasis};
`,Ba=p.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${q.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${J.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Va=p.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Ha=p.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
  white-space: nowrap;
`,Ua=p.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${J.eyebrowFg};
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,Wa=p.span`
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
    color: ${J.eyebrowFg};
  }
`,Ga=p.span`
  display: block;
  max-width: 148px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  letter-spacing: -0.0004px;
  text-align: center;
  color: ${J.eyebrowFg};

  & > span {
    white-space: nowrap;
  }
`;function Ka(e){let t=e.match(/^(.*\.)([^.]+\.[^.]+)$/);return t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`span`,{children:t[1]}),(0,I.jsx)(`wbr`,{}),(0,I.jsx)(`span`,{children:t[2]})]}):e}var qa=_`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ja=_`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,Ya=p.div`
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
  background: ${q.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?l`
          ${Ja} 0.22s ease-in both
        `:l`
          ${qa} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xa=p.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${J.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Za=p.div`
  flex: 1 1 0;
  min-width: 0;
`,Qa=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.successFg};
`,$a=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,eo=p.button`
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
  color: ${q.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,to=3200,no=220;function ro({onDismiss:e}){let[t,n]=(0,F.useState)(!1);return(0,F.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),to);return()=>window.clearTimeout(e)},[]),(0,F.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,no);return()=>window.clearTimeout(n)},[t,e]),(0,I.jsxs)(Ya,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,I.jsx)(Xa,{"aria-hidden":`true`,children:(0,I.jsx)(f,{})}),(0,I.jsxs)(Za,{children:[(0,I.jsx)(Qa,{children:`Copied email to clipboard`}),(0,I.jsx)($a,{children:`Send an email to see how your support is shaping up`})]}),(0,I.jsx)(eo,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,I.jsx)(P,{})})]})}var io={primary:Ra,basic:za};function ao(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,I.jsx)(fa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,I.jsx)(ua,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,I.jsxs)(Ba,{type:`button`,onClick:e.onClick,...t,children:[(0,I.jsx)(ve,{"aria-hidden":`true`}),(0,I.jsxs)(Va,{children:[(0,I.jsx)(Ha,{children:e.label}),(0,I.jsx)(Ua,{children:e.sublabel})]})]},e.label);let n=io[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,I.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,I.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,I.jsx)(i,{"aria-hidden":`true`})]},e.label)}function oo(e){return(0,I.jsx)(lo,{children:e.map(e=>(0,I.jsxs)(uo,{children:[(0,I.jsx)(fo,{children:e.heading}),ao({...e,sublabel:void 0}),e.sublabel&&(0,I.jsx)(Ga,{children:Ka(e.sublabel)})]},e.heading))})}function so(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,I.jsxs)(lo,{children:[t&&(0,I.jsxs)(uo,{children:[(0,I.jsx)(fo,{children:`For admins like you`}),ao(t)]}),n&&(0,I.jsxs)(uo,{children:[(0,I.jsx)(fo,{children:`For your team`}),ao(n)]})]})}var co=(0,F.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(0,I.jsxs)(Pa,{"data-accordion-chrome":!0,$open:t,children:[t?(0,I.jsx)(le,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,I.jsx)(se,{tag:`h3`,style:{margin:0,color:J.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,I.jsx)(N,{style:{margin:0,color:J.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,I.jsxs)(wa,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,I.jsx)(Ea,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,I.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,I.jsxs)(Na,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,I.jsx)(Fa,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,I.jsx)(m,{"aria-hidden":`true`}):(0,I.jsx)(be,{"aria-hidden":`true`})}),p,(0,I.jsx)(Ia,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,I.jsx)(Ma,{$open:t,"aria-hidden":`true`,children:(0,I.jsx)(de,{})})})]}),(0,I.jsx)(ka,{$open:t,children:(0,I.jsxs)(Aa,{children:[t&&s.length>0&&(0,I.jsxs)(ja,{children:[c===`copilot-columns`?so(s):c===`headed-columns`?oo(s):s.map(e=>ao(e)),c!==`headed-columns`&&s.filter(e=>e.variant===`share-email`&&e.sublabel).map(e=>(0,I.jsx)(Wa,{children:e.sublabel},e.sublabel))]}),t&&(0,I.jsx)(Oa,{children:(0,I.jsx)(Da,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),lo=p.div`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 32px;
  align-items: start;
  width: 100%;

  @media (max-width: 480px) {
    justify-content: space-evenly;
    gap: 8px;
  }
`,uo=p.div`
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
`,fo=p.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,po=p.aside`
  position: relative;
  flex: 0 0 ${Vi}px;
  width: ${Vi}px;
  min-width: ${Vi}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border-left: 1px solid ${J.visualBorder};
  overflow: hidden;

  @media (max-width: 1024px) {
    ${({$fixedSide:e})=>e?``:`
    flex: none;
    width: 100%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid ${J.visualBorder};
    min-height: 280px;
    `}
  }

  @media (max-width: 640px) {
    display: ${({$fixedSide:e})=>e?`block`:`none`};
  }
`,mo=p.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Ki}ms ${Y}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ho=p.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,go=p.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e,$duration:t})=>e?l`${e} ${t??X}ms ${t?`cubic-bezier(0.33, 0, 0.2, 1)`:Y} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function _o(e,t){return e&&t?J.green100:J.blue200}var vo=[`What can copilot do?`,`Help me get started`],yo={"ai-agent":te,knowledge:me,copilot:A,default:Se},bo={"ai-agent":fe,knowledge:oe,copilot:ne},xo=`support@joescoffee.zendesk.com`;function So(e,{agentReady:t=!1}={}){return e?[{label:`Ask AI agent customer questions`,icon:xe,variant:`primary`}]:t?[{label:`Check out your agent`,icon:xe,variant:`primary`}]:[{label:`Create an AI agent`,icon:xe,variant:`primary`}]}function Co(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function wo(e,t=!1){return e.id===`ai-agent`?Co(t):e.description}var Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:xe,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:ye,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Guides agents, helps admins.`,layout:`copilot-columns`,actions:[{label:`What it does`,icon:t,variant:`copilot-prompt`,column:`admin`},{label:`See a ticket`,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Connect your email, or start with one we made for you.`,layout:`headed-columns`,actions:[{heading:`Already have one`,label:`Connect email`,icon:ge,variant:`primary`},{heading:`Need one now`,label:`Copy address`,sublabel:xo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:_e,variant:`primary`}]}],To=Z.length;function Eo(e){return e?Z.findIndex(t=>t.id===e):-1}function Do(e){return e===`knowledge`}function Oo(e){return e===`copilot`}var Q=`idle`;function ko(e,t){return e&&t?t:Q}function Ao(e){return e===Q?Ce:yo[e]||yo.default}function jo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function Mo({aiGlowOpen:e,openRowDone:t}){return e?(0,I.jsx)(Ta,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,I.jsx)(`img`,{src:t?we:Te,alt:``})}):null}function No({taskId:e,active:t,done:n,forceDirection:r,fixedSide:i=!1,revealMs:a}){let o=ko(t,e),s=(0,F.useRef)(o),c=(0,F.useRef)(!0),l=a??X,u=typeof a==`number`,[d,f]=(0,F.useState)(!1),[p,m]=(0,F.useState)({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:u});(0,F.useEffect)(()=>{f(!0)},[]),(0,F.useLayoutEffect)(()=>{if(c.current){c.current=!1,s.current=o;return}let e=s.current;if(e===o)return;let t=Eo(e===Q?null:e),n=Eo(o===Q?null:o),i=1;r===1||r===-1?i=r:t<0&&n>=0?i=1:n<0&&t>=0?i=-1:n>t?i=1:n<t&&(i=-1),m({outgoingVisualKey:e||null,incomingVisualKey:o,direction:i,animateEnter:e===Q});let a=window.setTimeout(()=>{m({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:!1}),s.current=o},l);return()=>window.clearTimeout(a)},[o,r,l]);let h=_o(t,n),g=p.incomingVisualKey??o,_=g===Q,v=Do(g),y=Oo(g),b=u?qi:p.direction>0?Yi:Xi,x=u?Ji:p.direction>0?Zi:Qi;return(0,I.jsxs)(po,{$fixedSide:i,"aria-label":`Task preview`,children:[(0,I.jsx)(mo,{$color:h,$animate:d}),(0,I.jsxs)(ho,{children:[p.outgoingVisualKey&&(0,I.jsx)(go,{$layered:!0,$idleVisual:p.outgoingVisualKey===Q,$copilotVisual:Oo(p.outgoingVisualKey),$knowledgeVisual:Do(p.outgoingVisualKey),$animation:x,$duration:u?l:void 0,src:Ao(p.outgoingVisualKey),alt:``}),g&&(0,I.jsx)(go,{$layered:!!p.outgoingVisualKey,$idleVisual:_,$copilotVisual:y,$knowledgeVisual:v,$animation:p.outgoingVisualKey||p.animateEnter?b:void 0,$duration:u?l:void 0,src:Ao(g),alt:_?``:bo[g]??``})]})]})}function Po(){let e=Z[0];return(0,I.jsx)(Sa,{children:(0,I.jsx)(co,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:wo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function Fo({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,initialModal:i=null}){let a=e>(0,F.useRef)(e).current,o=r&&!a,[s,c]=(0,F.useState)(()=>r?null:Z[0].id),[l,u]=(0,F.useState)({}),[d,f]=(0,F.useState)(null),[p,m]=(0,F.useState)(i===`ask-agent`?`ask-agent`:null),[h,g]=(0,F.useState)(!1),_=(0,F.useRef)(l),v=(0,F.useRef)(0),y=(0,F.useRef)(null),[b,x]=(0,F.useState)(null),[S,C]=(0,F.useState)(null),w=(0,F.useCallback)(e=>e===`ai-agent`?a||!!l[`ai-agent`]:!!l[e],[a,l]),T=(0,F.useCallback)(()=>{let e=y.current,{openRowGradient:t,aiGlowOpen:n}=jo(e,s);x(t),C(n)},[s]);(0,F.useEffect)(()=>{_.current=l},[l]),(0,F.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,F.useEffect)(()=>{if(!d)return;let e=window.setTimeout(()=>f(null),Ri);return()=>window.clearTimeout(e)},[d]),(0,F.useEffect)(()=>{!a||!t||(u(e=>({...e,"ai-agent":!0})),c(`knowledge`))},[a,t]);let ee=s?w(s):!1,E=e=>{c(t=>t===e?null:e)},D=(e,t)=>{if(t.stopPropagation(),l[e]){window.clearTimeout(v.current),f(null),u(t=>({...t,[e]:!1})),c(e);return}f(e),u(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=_.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&c(r.id)},zi)},O=Z.reduce((e,t)=>t.id===`ai-agent`?e+(a||l[`ai-agent`]?1:0):e+ +!!l[t.id],0),te=O===To,[ne,k]=(0,F.useState)(!1),[A,j]=(0,F.useState)(!1),[M,N]=(0,F.useState)(!1),re=(0,F.useRef)(!1);(0,F.useEffect)(()=>{te&&!re.current&&(re.current=!0,k(!0))},[te]);let ie=(0,F.useCallback)(()=>{k(!1),j(!0)},[]),ae=(0,F.useCallback)(()=>{k(!1),N(!0)},[]),oe=(0,F.useCallback)(()=>{j(!1),k(!0)},[]),ce=(0,F.useCallback)(()=>{j(!1),N(!0)},[]);(0,F.useLayoutEffect)(()=>{T();let e=y.current;if(!e)return;let t=s?e.querySelector(`[data-v7-accordion-item][data-task-id="${s}"]`):null,n=new ResizeObserver(T);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,T),()=>{n.disconnect(),window.removeEventListener(`resize`,T)}},[s,T,a,t,d,l]);let ue=(0,F.useCallback)(async()=>{try{await navigator.clipboard.writeText(xo)}catch{let e=document.createElement(`textarea`);e.value=xo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}g(!0)},[]),de=(0,F.useCallback)(()=>g(!1),[]),fe=(e,t=!1,{agentReady:n=!1}={})=>(e.id===`ai-agent`?So(t,{agentReady:n}):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Check out your agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>m(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>m(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>m(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>m(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>m(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:ue}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>m(`invite-team`)}:t),pe=e=>{let i=e.id===`ai-agent`;if(i&&r&&!a)return(0,I.jsx)(co,{taskId:e.id,open:s===e.id,done:!1,wiping:!1,title:e.title,description:wo(e,!1),actions:fe(e,!1,{agentReady:!0}),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);if(i&&a)return(0,I.jsx)(co,{taskId:e.id,ref:n,hidden:!t,open:s===e.id,done:!0,wiping:!1,title:e.title,description:wo(e,!0),actions:fe(e,!0),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);let c=!o&&s===e.id,u=e.id===`ai-agent`?w(`ai-agent`):!!l[e.id];return(0,I.jsx)(co,{taskId:e.id,open:c,done:u,wiping:d===e.id,title:e.title,description:wo(e,u),actions:fe(e,u),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id)},me=o&&s===`ai-agent`,he=me?`ai-agent`:s,P=me||!o&&!!s,ge=me?!1:he?w(he):!1;return M?(0,I.jsx)(ms,{}):(0,I.jsxs)(ea,{"aria-labelledby":`launchpad-heading`,children:[(0,I.jsx)(Ui,{}),(0,I.jsx)(zo,{}),(0,I.jsx)(Bo,{}),(0,I.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,I.jsxs)(pa,{children:[(0,I.jsxs)(ma,{children:[(0,I.jsxs)(ha,{children:[(0,I.jsx)(le,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Set up your trial essentials`}),(0,I.jsx)(se,{style:{margin:0,color:J.descFg},children:`We've started your trial with content from your website. Keep going to see more.`})]}),(0,I.jsxs)(ya,{children:[O,` of `,To,` completed`]})]}),(0,I.jsx)(ga,{children:(0,I.jsx)(_a,{role:`meter`,"aria-label":`Trial essentials completed`,"aria-valuemin":0,"aria-valuemax":To,"aria-valuenow":O,children:(0,I.jsx)(va,{style:{width:`${O/To*100}%`}})})})]}),(0,I.jsxs)(ba,{children:[(0,I.jsxs)(xa,{ref:y,children:[(0,I.jsx)(Mo,{aiGlowOpen:S,openRowDone:ee}),b&&d===s&&(0,I.jsx)(Ca,{$top:b.top,$height:b.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,I.jsx)(Sa,{"data-v7-accordion":!0,children:Z.map(e=>pe(e))})]}),(0,I.jsx)(No,{taskId:he,active:P,done:ge})]})]}),p===`articles`&&(0,I.jsx)(Yt,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>m(null),onResolved:()=>m(null)}),p===`add`&&(0,I.jsx)(nr,{onClose:()=>m(null)}),p===`ask-agent`&&(0,I.jsx)(xn,{onClose:()=>m(null)}),p===`example-ticket`&&(0,I.jsx)(bn,{onClose:()=>m(null)}),p===`connect-email`&&(0,I.jsx)(An,{onClose:()=>m(null)}),p===`invite-team`&&(0,I.jsx)(zn,{onClose:()=>m(null)}),ne&&!A&&(0,I.jsx)(pi,{onSeePlans:ie,onKeepExploring:ae,onClose:()=>k(!1)}),A&&(0,I.jsx)(Pi,{onNotNow:ce,onClose:oe}),h&&(0,De.createPortal)((0,I.jsx)(ro,{onDismiss:de}),document.body)]})}var Io=()=>Object.fromEntries(Z.map(e=>[e.id,!0]));function Lo(){let[e,t]=(0,F.useState)(null),[n,r]=(0,F.useState)(Io),[i,a]=(0,F.useState)(null),[o,s]=(0,F.useState)(null),[c,l]=(0,F.useState)(!1),u=(0,F.useRef)(null),[d,f]=(0,F.useState)(null),[p,m]=(0,F.useState)(null),h=(0,F.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=jo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,F.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Ri);return()=>window.clearTimeout(e)},[i]),(0,F.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,F.useCallback)(async()=>{try{await navigator.clipboard.writeText(xo)}catch{let e=document.createElement(`textarea`);e.value=xo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,F.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?So(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Check out your agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>s(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ui,{}),(0,I.jsxs)(ba,{children:[(0,I.jsxs)(xa,{ref:u,children:[(0,I.jsx)(Mo,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,I.jsx)(Ca,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,I.jsx)(Sa,{"data-v7-accordion":!0,children:Z.map(t=>{let r=!!n[t.id];return(0,I.jsx)(co,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:wo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,I.jsx)(No,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,I.jsx)(Yt,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,I.jsx)(nr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,I.jsx)(xn,{onClose:()=>s(null)}),o===`example-ticket`&&(0,I.jsx)(bn,{onClose:()=>s(null)}),o===`connect-email`&&(0,I.jsx)(An,{onClose:()=>s(null)}),o===`invite-team`&&(0,I.jsx)(zn,{onClose:()=>s(null)}),c&&(0,De.createPortal)((0,I.jsx)(ro,{onDismiss:b}),document.body)]})}var Ro=ea;function zo(){return(0,I.jsxs)(ta,{children:[(0,I.jsx)(N,{style:{margin:0,color:J.eyebrowFg},children:`Launchpad`}),(0,I.jsx)(j,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:J.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function Bo(){return(0,I.jsxs)(na,{children:[(0,I.jsxs)(ra,{children:[(0,I.jsx)(le,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Get help from admin copilot`}),(0,I.jsx)(ia,{"aria-hidden":`true`})]}),(0,I.jsx)(aa,{children:vo.map(e=>(0,I.jsx)(`li`,{children:(0,I.jsx)(ca,{children:e})},e))})]})}var Vo=ie,$={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},Ho=1800,Uo=110,Wo=`cubic-bezier(0.16, 1, 0.3, 1)`,Go=392,Ko=_`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,qo=p.section`
  animation: ${Ko} 0.55s ${Wo} both;
  animation-delay: ${({$index:e=0})=>e*Uo}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Jo=p.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,Yo=p.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Xo=p.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${$.cardBorder};
  border-radius: 16px;
  background: ${Vo.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,Zo=p.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Qo=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,$o=p.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,es=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ts=p.div`
  display: flex;
  border-bottom: 1px solid ${$.cardBorder};
`,ns=p.button`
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
`,rs=p.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${Vo.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,is=p.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${$.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${Vo.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${$.cardBorder};
    border-bottom: none;
  }
`,as=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${$.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,os=p.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,ss=p(N)`
  && {
    margin: 0;
    color: ${$.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,cs=p.button`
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
  color: ${Vo.grey[600]};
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
`,ls=p.div`
  flex: 0 0 ${Go}px;
  width: ${Go}px;
  min-width: ${Go}px;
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
`,us=[`{More stuff}`,`Trial essentials`];us[0];var ds=us[1],fs=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function ps(){let[e,t]=(0,F.useState)(us[0]);return(0,I.jsxs)(Ro,{"aria-label":`Launchpad`,children:[(0,I.jsx)(qo,{$index:0,children:(0,I.jsx)(zo,{})}),(0,I.jsxs)(Jo,{children:[(0,I.jsx)(qo,{$index:1,children:(0,I.jsx)(Bo,{})}),(0,I.jsx)(qo,{$index:2,children:(0,I.jsxs)(Yo,{children:[(0,I.jsx)(le,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Team performance`}),(0,I.jsxs)(Xo,{children:[(0,I.jsx)(Zo,{children:(0,I.jsx)(ce,{"aria-hidden":`true`})}),(0,I.jsxs)(Qo,{children:[(0,I.jsx)(se,{isBold:!0,style:{margin:0,color:$.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,I.jsx)(se,{style:{margin:0,color:$.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,I.jsx)(qo,{$index:3,children:(0,I.jsxs)(Yo,{children:[(0,I.jsx)($o,{children:(0,I.jsxs)(es,{children:[(0,I.jsx)(le,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Keep exploring`}),(0,I.jsx)(N,{style:{margin:0,color:$.descFg},children:`Get the most out of your x-day trial`})]})}),(0,I.jsx)(ts,{role:`tablist`,children:us.map(n=>(0,I.jsx)(ns,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===ds?(0,I.jsx)(Lo,{}):(0,I.jsxs)(rs,{children:[(0,I.jsx)(is,{children:fs.map(e=>(0,I.jsxs)(as,{children:[(0,I.jsxs)(os,{children:[(0,I.jsx)(se,{style:{margin:0,color:$.defaultFg},children:e.title}),(0,I.jsx)(ss,{children:e.subtitle})]}),(0,I.jsx)(cs,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,I.jsx)(de,{"aria-hidden":`true`})})]},e.id))}),(0,I.jsx)(ls,{"aria-hidden":`true`,children:(0,I.jsx)(`img`,{src:Se,alt:``})})]})]})})]})]})}function ms(){let[e,t]=(0,F.useState)(!1);return(0,F.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),Ho);return()=>window.clearTimeout(e)},[]),e?(0,I.jsx)(ps,{}):(0,I.jsx)(ue,{})}export{ni as i,Po as n,Fo as r,ms as t};