import{C as e,D as t,E as n,S as r,_ as i,a,b as o,k as s,v as c,x as l}from"./StyledButton-BWdti6YB.js";import{a as u,t as d}from"./PrototypeToolsGate-D67Xtsp9.js";import{t as f}from"./ThemeProvider-BE3cjdb4.js";import{$ as p,A as m,B as h,D as g,E as _,F as v,G as y,H as b,I as x,J as S,K as C,L as w,M as T,N as ee,O as E,P as D,Q as te,R as O,T as k,U as A,V as j,W as ne,X as re,Y as ie,Z as ae,a as M,at as oe,c as se,et as ce,it as le,j as ue,k as de,l as fe,m as pe,nt as me,o as he,ot as ge,p as _e,q as ve,r as ye,rt as be,s as xe,st as Se,t as Ce,tt as we,u as Te,w as Ee,z as De}from"./LaunchpadMainContent-ClyGOf4U.js";import{t as Oe}from"./trial-welcome-hero-BCnuSsLZ.js";import{o as ke}from"./prototypeCatalog-DolyzOJ7.js";import{a as Ae,i as je,n as Me,o as Ne,r as Pe,s as Fe,t as Ie}from"./v2-launchpad-illustration-C9fGLhsP.js";import{t as Le}from"./v5-idle-visual-DkYGowGR.js";import{n as Re,t as ze}from"./v6-ai-glow-open-BvWGDslq.js";import{t as Be}from"./zendesk-stroke-CDLXuIdq.js";import{n as Ve,r as He,t as Ue}from"./sparkle-stroke-RJKVQkJd.js";var We=u(),N=s(t(),1),Ge=s(n(),1),P=a(),F=c,I={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Ke=o`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,qe=o`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Je=o`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ye=o`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,Xe=o`
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ze=e.div`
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
  animation: ${({$closing:e,$instant:t,$slowEnter:n})=>e?r`
          ${qe} 0.24s ease-in both
        `:t?`none`:n?r`
              ${Ke} 0.7s ease-out both
            `:r`
              ${Ke} 0.24s ease-out both
            `};

  @media (max-width: 768px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qe=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${F.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transform-origin: center;
  /* Smoothly animate width changes (e.g. WelcomeAgentModal expanding to reveal
     the customize panel). Only width/max-width transition, so it never fights
     the transform/opacity pop-in/out animation below. */
  transition: width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({$closing:e,$slowEnter:t})=>e?r`
          ${Ye} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:t?r`
            ${Xe} 0.85s cubic-bezier(0.22, 1, 0.36, 1) both
          `:r`
            ${Je} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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

  ${({$fill:e})=>e&&r`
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
`,L=e.button`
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
  color: ${F.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,$e=240;function R({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1,slowEnter:o=!1,fill:s=!1}){let[c,l]=(0,N.useState)(!1),u=e=>{let r=e===`complete`;l(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},$e),!0))};return(0,N.useEffect)(()=>{let e=e=>{e.key===`Escape`&&u()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Ge.createPortal)((0,P.jsx)(Ze,{$closing:c,$instant:a,$slowEnter:o,onMouseDown:u,children:(0,P.jsx)(Qe,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:c,$slowEnter:o,$fill:s,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(u):r})}),document.body)}var z=e.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${I.titleFg};
`,B=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,et=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${I.headerBg};
  border-bottom: 1px solid ${I.cardBorder};
`,tt=e.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||I.azureBg};
  color: ${F.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,nt=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,V=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||I.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||I.emphasisFg};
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
`,rt=e.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${I.primaryFg};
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
`,it=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: ${({$singleRow:e})=>e?`nowrap`:`wrap`};
  gap: ${({$singleRow:e})=>e?`8px`:`12px`};
  padding: 20px;
  background: ${F.white};
  border-top: 1px solid ${I.subtleBorder};
  flex-shrink: 0;

  @media (max-width: 640px) {
    ${({$singleRow:e})=>e&&r`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,at=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${I.emphasisFg};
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
`,ot=e.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,st=e.span`
  @media (max-width: 640px) {
    display: none;
  }
`,ct=e.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,lt=e.button`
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
`,ut=e(lt)`
  border: none;
  background: transparent;
  color: ${I.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,dt=e(lt)`
  border: none;
  background: ${I.emphasisFg};
  color: ${F.white};

  &:hover {
    opacity: 0.9;
  }
`;e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${I.purpleBg};
  overflow-y: auto;
`,e.div`
  display: flex;
  flex-direction: column;
  background: ${F.white};
  border: 1px solid ${I.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var ft=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${F.grey[900]};
`,pt=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,mt=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${I.cardBorder};
  border-radius: 4px;
  background: ${F.white};
`,ht=e.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,gt=e(De)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${I.successGreen};
`,_t=e.button`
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
  color: ${F.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,vt=e.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${I.primaryFg};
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
`,yt=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function bt(){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ft,{children:`Start URLs`}),yt.map((e,t)=>(0,P.jsxs)(pt,{children:[(0,P.jsxs)(mt,{children:[(0,P.jsx)(ht,{children:e}),(0,P.jsx)(gt,{"aria-label":`Valid`})]}),(0,P.jsx)(_t,{type:`button`,"aria-label":`Remove URL`,children:(0,P.jsx)(j,{})})]},t)),(0,P.jsxs)(vt,{type:`button`,children:[(0,P.jsx)(h,{}),`Add URL`]})]})}var xt=e.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,St=e.div`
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
`,Ct=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${I.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,wt=e.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${I.accentEmphasis};
  color: ${F.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,Tt=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Et=e.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: ${({$wide:e})=>e?`none`:`370px`};
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${I.primaryFg}`:`1px solid ${I.subtleBorder}`};
  border-radius: ${({$selected:e,$accordion:t})=>e&&t?`8px 8px 0 0`:`8px`};
  border-bottom-width: ${({$selected:e,$accordion:t})=>e&&t?`0`:void 0};
  background: ${F.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,Dt=e.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 8px;
  color: ${I.bodyFg};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  transition: transform 0.16s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,Ot=e.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,kt=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,At=e.div`
  display: flex;
  flex-direction: column;
`,jt=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${I.primaryFg};
  border-top: 1px solid ${I.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${F.white};
  overflow: hidden;
`,Mt=e.div`
  box-sizing: border-box;
  max-height: ${({$height:e})=>e?`none`:`220px`};
  height: ${({$height:e})=>e?`${e}px`:`auto`};
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,Nt=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,Pt=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ft=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,It=e.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,Lt=e.span`
  font-size: 12px;
  line-height: 16px;
  color: ${I.statusFg};
`,Rt=e.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${F.white};
  border: 1px solid ${I.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,zt=e.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,Bt=e.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?I.titleFg:I.bodyFg};
`;e.div`
  height: 20px;
`;var Vt=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${I.headerBg};
  border-top: 1px solid ${I.subtleBorder};
`,Ht=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ut=e.button`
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
`,Wt=e(Ut)`
  border: 1px solid ${I.dangerFg};
  background: transparent;
  color: ${I.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,Gt=e(Ut)`
  border: none;
  background: transparent;
  color: ${I.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Kt=e(Ut)`
  border: none;
  background: ${I.successBg};
  color: ${F.white};

  &:hover {
    opacity: 0.9;
  }
`,qt=e.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${I.inputFocusBorder};
  border-radius: 8px;
  background: ${F.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Jt=e.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${I.inputFocusBorder};
  border-radius: 8px;
  background: ${F.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Yt=o`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,Xt=o`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,Zt=e.div`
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
  border: 1px solid ${I.cardBorder};
  border-radius: 16px;
  background: ${F.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?r`
          ${Xt} 0.22s ease-in both
        `:r`
          ${Yt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qt=e.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?I.successBg:F.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,$t=e.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?I.successBg:I.emphasisFg};
`,en=e.button`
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
  color: ${F.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,tn=3200,nn=220;function rn({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,N.useState)(!1),a=e===`published`;return(0,N.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),tn);return()=>window.clearTimeout(e)},[]),(0,N.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,nn);return()=>window.clearTimeout(e)},[r,t]),(0,P.jsxs)(Zt,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,P.jsx)(Qt,{$published:a,children:a?(0,P.jsx)(O,{}):(0,P.jsx)(w,{})}),(0,P.jsx)($t,{$published:a,children:a?`Article published`:n}),(0,P.jsx)(en,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,P.jsx)(j,{})})]})}var an=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,on=o`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,sn=o`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,cn=e.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?r`
          ${sn} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:r`
          ${on} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ln=e.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${I.bodyFg};
  text-align: center;
`,un=[{id:`a1`,title:`When can I visit in person?`,body:an,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping methods and delivery times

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
• Email: within one business day`,published:!0}],dn={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function fn(e,t){let n=un.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...dn,published:!0}:{...dn},...n]:n}function pn(e,t){return t===`knowledge`?`a1`:e?dn.id:`a1`}function mn(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function hn(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function gn({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`}){let i=(0,N.useRef)(fn(n,r)),[a,o]=(0,N.useState)(i.current),[s,c]=(0,N.useState)(pn(n,r)),[l,u]=(0,N.useState)(`next`),[d,f]=(0,N.useState)(null),[m,h]=(0,N.useState)(!1),[g,_]=(0,N.useState)(null),[v,y]=(0,N.useState)(0),x=(0,N.useRef)(null),C=(0,N.useRef)(null),w=(0,N.useRef)(null),T=(0,N.useCallback)(()=>f(null),[]),ee=(0,N.useRef)(!1),E=(0,N.useRef)(null),D=(0,N.useRef)(null);(0,N.useEffect)(()=>{if(ee.current||!(a.length===0||a.every(e=>e.published)))return;ee.current=!0,E.current={published:a.filter(e=>e.published).length,deleted:i.current.length-a.length};let e=window.setTimeout(()=>D.current?.(`complete`),900);return()=>window.clearTimeout(e)},[a]);let O=a.findIndex(e=>e.id===s),k=a[O]||a[0],A=e=>{let t=a.findIndex(t=>t.id===e);t===-1||e===s||(u(t>O?`next`:`prev`),h(!1),c(e))},ne=e=>o(t=>t.map(t=>t.id===s?{...t,...e}:t)),re=()=>{o(e=>e.map(e=>e.id===s?{...e,published:!0}:e)),f(`published`);let e=[...a.slice(O+1),...a.slice(0,O)].find(e=>e.id!==s&&!e.published);if(e){let t=a.findIndex(t=>t.id===e.id);u(t>O?`next`:`prev`),h(!1),c(e.id)}},ie=()=>{if(k?.type===`crawler`)return;f(`deleted`),h(!1);let e=a[O+1]||a[O-1]||null;u(a[O+1]?`next`:`prev`),o(e=>e.filter(e=>e.id!==s)),e&&c(e.id)},M=r===`knowledge`;(0,N.useEffect)(()=>{if(!M)return;let e=x.current;if(!e)return;let t=e.clientHeight,n=new ResizeObserver(()=>{let n=e.clientHeight;Math.abs(n-t)<1||(t=n,y(e=>e+1))});return n.observe(e),()=>n.disconnect()},[M]),(0,N.useLayoutEffect)(()=>{if(!M)return;let e=x.current;if(!e)return;let t=[...e.querySelectorAll(`[data-accordion-item]`)],n=t.findIndex(e=>e.dataset.articleId===s),r=t[n],i=r?.querySelector(`[data-article-body]`);if(!r||!i||n<0)return;let a=n>0?t[n-1]:null,o=n<t.length-1?t[n+1]:null,c=e.querySelector(`[data-accordion-list]`),l=c&&parseFloat(getComputedStyle(c).rowGap)||0,u=e.closest(`[role="dialog"]`)?.querySelector(`[aria-label="Close"]`),d=e.getBoundingClientRect().top,f=u?Math.max(16,Math.round(u.getBoundingClientRect().bottom-d+8)):16,p=r.getBoundingClientRect().height-i.getBoundingClientRect().height,m=a?a.getBoundingClientRect().height:0,h=o?o.getBoundingClientRect().height:0,g;if(a){let t=l+(o?l:0);g=e.clientHeight-f-16-m-h-t-p}else{let t=r.getBoundingClientRect().top-d+e.scrollTop,n=o?l:0;g=e.clientHeight-16-t-h-n-p}let v=Math.max(120,Math.round(g));i.style.height=`${v}px`,i.style.maxHeight=`none`,_(e=>e===v?e:v);let y=C.current!==null&&C.current!==s;y&&(w.current=null),C.current=s;let b=0;if(a){let t=a.getBoundingClientRect().top-e.getBoundingClientRect().top;b=Math.max(0,Math.round(e.scrollTop+t-f))}if(Math.abs(e.scrollTop-b)<2||!y&&w.current===b)return;w.current=b;let S=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:b,behavior:y&&!S?`smooth`:`auto`})},[M,s,v]);let oe=M?b:ae,se=M?a.filter(e=>e.type!==`crawler`):a,ce=(e,{accordion:t=!1}={})=>(0,P.jsxs)(Et,{type:`button`,$selected:e.id===s,$compactGap:M,$wide:t,$accordion:t,"aria-expanded":t?e.id===s:void 0,onClick:()=>A(e.id),children:[(0,P.jsx)(tt,{$bg:e.type===`crawler`?I.azureBg:I.greyIconBg,children:e.type===`crawler`?(0,P.jsx)(te,{}):(0,P.jsx)(oe,{})}),(0,P.jsxs)(Nt,{children:[(0,P.jsx)(Pt,{children:e.title}),(0,P.jsxs)(Ft,{children:[(0,P.jsx)(It,{$published:hn(e,r)}),(0,P.jsx)(Lt,{children:mn(e,r)})]})]}),t&&(0,P.jsx)(Dt,{$open:e.id===s,"aria-hidden":`true`,children:(0,P.jsx)(p,{})})]},e.id);return(0,P.jsx)(R,{width:M?640:1024,fill:M,onClose:e,onComplete:()=>t?.(E.current),labelledBy:`review-articles-title`,children:e=>(D.current=e,(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),M?(0,P.jsxs)(Ot,{ref:x,children:[(0,P.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,P.jsx)(z,{id:`review-articles-title`,children:`Review knowledge`}),(0,P.jsx)(B,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,P.jsx)(kt,{"data-accordion-list":!0,children:se.map(e=>{let t=e.id===s;return(0,P.jsxs)(At,{"data-accordion-item":!0,"data-article-id":e.id,children:[ce(e,{accordion:!0}),t&&(0,P.jsxs)(jt,{children:[(0,P.jsx)(Mt,{"data-article-body":!0,$height:g,children:e.type===`crawler`?(0,P.jsx)(bt,{}):(0,P.jsx)(Bt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,P.jsxs)(Vt,{children:[(0,P.jsx)(Wt,{type:`button`,onClick:ie,children:`Archive`}),(0,P.jsx)(Ht,{children:(0,P.jsx)(Kt,{type:`button`,onClick:re,children:`Publish`})})]}),d&&(0,P.jsx)(rn,{variant:d,removedLabel:`Article archived`,onDismiss:T},`${d}-${s}`)]})]},e.id)})})]}):(0,P.jsxs)(xt,{children:[(0,P.jsxs)(St,{children:[(0,P.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,P.jsx)(z,{id:`review-articles-title`,children:M?`Review knowledge`:`Review articles`}),(0,P.jsx)(B,{children:M?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,P.jsx)(Tt,{children:a.map(e=>ce(e))})]}),(0,P.jsxs)(Ct,{children:[(0,P.jsx)(wt,{children:k?.type===`crawler`?`Crawler content`:`Article content`}),(0,P.jsxs)(Rt,{children:[k?(0,P.jsx)(cn,{$direction:l,children:k.type===`crawler`?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(et,{children:[(0,P.jsx)(tt,{$bg:I.azureBg,$size:40,$icon:16,children:(0,P.jsx)(te,{})}),(0,P.jsx)(nt,{children:k.title})]}),(0,P.jsx)(zt,{children:(0,P.jsx)(bt,{})}),(0,P.jsx)(Vt,{children:(0,P.jsx)(Ht,{style:{marginLeft:`auto`},children:(0,P.jsx)(Kt,{type:`button`,onClick:re,children:`Done`})})})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(et,{children:[(0,P.jsx)(tt,{$bg:I.azureBg,$size:40,$icon:16,children:(0,P.jsx)(oe,{})}),!M&&m?(0,P.jsx)(qt,{"aria-label":`Article title`,value:k.title,onChange:e=>ne({title:e.target.value})}):(0,P.jsx)(nt,{children:k.title})]}),(0,P.jsx)(zt,{children:!M&&m?(0,P.jsx)(Jt,{"aria-label":`Article body`,value:k.body,onChange:e=>ne({body:e.target.value})}):(0,P.jsx)(Bt,{style:{whiteSpace:`pre-wrap`},children:k.body})}),(0,P.jsxs)(Vt,{children:[(0,P.jsx)(Wt,{type:`button`,onClick:ie,children:M?`Archive`:`Delete`}),(0,P.jsxs)(Ht,{children:[!M&&(0,P.jsx)(Gt,{type:`button`,onClick:()=>h(e=>!e),children:m?`Done`:`Edit`}),(0,P.jsx)(Kt,{type:`button`,onClick:re,children:`Publish`})]})]})]})},s):(0,P.jsx)(ln,{children:`All articles reviewed.`}),d&&(0,P.jsx)(rn,{variant:d,removedLabel:M?`Article archived`:`Article deleted`,onDismiss:T},`${d}-${s}`)]})]})]}),(0,P.jsx)(it,{$singleRow:M,children:M?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(at,{type:`button`,onClick:e,children:`Close`}),(0,P.jsxs)(ot,{children:[(0,P.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,P.jsx)(st,{children:`Edit in Knowledge admin`}),(0,P.jsx)(ct,{children:`Edit`}),(0,P.jsx)(S,{})]}),(0,P.jsxs)(V,{type:`button`,onClick:e,children:[(0,P.jsx)(st,{children:`Test your AI agent again`}),(0,P.jsx)(ct,{children:`Test AI agent`})]})]})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,P.jsx)(S,{})]}),(0,P.jsx)(V,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var _n=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${I.blueBg};
  border-bottom: 1px solid ${I.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,vn=e.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${I.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,yn=o`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,bn=o`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,xn=40,Sn=320,Cn=90,wn=e.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${yn} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${xn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Tn=e.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${I.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${F.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,En=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Dn=e.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${I.agentLabelFg};
`,On=e.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${F.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.agentBubbleFg};
`,kn=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,An=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${I.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${I.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  animation: ${bn} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>Sn+e*Cn}ms;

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
`,jn=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Mn=e.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 2px solid ${I.inputFocusBorder};
  border-radius: 30px;
  background: ${F.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.inputPlaceholderFg};
`,Nn=e.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${I.emphasisFg};
  color: ${F.white};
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
`,Pn=[`Do you accept used returns?`,`How do I start an exchange?`],Fn=`Hi Maya — thanks for reaching out. I checked order #1842 and your two bags of house blend are packed at our Buda roastery. They ship today, and you’ll get a tracking email as soon as the carrier scans the box. If you’d rather pick them up, we can hold the order for Thursday office hours or a Friday appointment. Just say which you prefer and I’ll set it up.

Thanks,
Joe the Coffee Guy`,In=e.span`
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
`,Ln=e(jn)`
  align-items: flex-end;
`,Rn=e.textarea`
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
  height: auto;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px solid ${I.inputFocusBorder};
  border-radius: 20px;
  background: ${F.white};
  color: ${I.agentBubbleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  resize: none;

  &:focus {
    outline: none;
  }
`;function zn(){return(0,P.jsxs)(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[(0,P.jsx)(`circle`,{cx:`20`,cy:`20`,r:`20`,fill:`#f3d5c4`}),(0,P.jsx)(`circle`,{cx:`20`,cy:`16`,r:`7`,fill:`#e2b394`}),(0,P.jsx)(`path`,{d:`M8 36c2.2-7 7-10 12-10s9.8 3 12 10`,fill:`#c98462`}),(0,P.jsx)(`path`,{d:`M13 15c1.2-3 3.4-4.5 7-4.5 2.2 0 4 .6 5.4 1.8`,fill:`#3d2a22`}),(0,P.jsx)(`circle`,{cx:`17.2`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`}),(0,P.jsx)(`circle`,{cx:`22.6`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`})]})}function Bn({onClose:e}){let[t,n]=(0,N.useState)(Fn),r=(0,N.useRef)(null);return(0,N.useLayoutEffect)(()=>{let e=r.current;e&&(e.style.height=`auto`,e.style.height=`${e.scrollHeight}px`)},[t]),(0,P.jsx)(R,{width:544,onClose:e,labelledBy:`example-ticket-title`,fill:!0,children:e=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),(0,P.jsxs)(_n,{children:[(0,P.jsx)(z,{id:`example-ticket-title`,children:`We created an example customized ticket`}),(0,P.jsx)(B,{children:`Respond like an agent with our copilot assist.`})]}),(0,P.jsxs)(vn,{children:[(0,P.jsxs)(wn,{children:[(0,P.jsx)(In,{children:(0,P.jsx)(zn,{})}),(0,P.jsxs)(En,{children:[(0,P.jsx)(Dn,{children:`Customer Ticket`}),(0,P.jsx)(On,{children:`Hi, I ordered two bags of the house blend yesterday for our office (order #1842) and tracking still says it hasn't shipped. We're in Buda — could I pick it up instead?`})]})]}),(0,P.jsxs)(Ln,{children:[(0,P.jsx)(Rn,{ref:r,"aria-label":`Copilot suggested reply`,spellCheck:!1,value:t,onChange:e=>n(e.target.value)}),(0,P.jsx)(Nn,{type:`button`,children:`Send`})]})]}),(0,P.jsx)(it,{style:{justifyContent:`flex-end`},children:(0,P.jsx)(V,{type:`button`,onClick:e,children:`Done`})})]})})}function Vn({onClose:e}){return(0,P.jsx)(R,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),(0,P.jsxs)(_n,{children:[(0,P.jsx)(z,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,P.jsx)(B,{children:`The more knowledge, the more it can answer.`})]}),(0,P.jsxs)(vn,{children:[(0,P.jsxs)(wn,{children:[(0,P.jsx)(Tn,{"aria-hidden":`true`}),(0,P.jsxs)(En,{children:[(0,P.jsx)(Dn,{children:`AI agent`}),(0,P.jsx)(On,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,P.jsx)(kn,{children:Pn.map((e,t)=>(0,P.jsx)(An,{type:`button`,$index:t,children:e},e))}),(0,P.jsxs)(jn,{children:[(0,P.jsx)(Mn,{children:`Ask AI agent a question`}),(0,P.jsx)(Nn,{type:`button`,children:`Send`})]})]}),(0,P.jsxs)(it,{children:[(0,P.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,P.jsx)(S,{})]}),(0,P.jsx)(V,{type:`button`,onClick:e,children:`Done`})]})]})})}var Hn=e.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Un=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Wn=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,Gn=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,Kn=e.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${F.grey[100]};
  border-radius: 4px;
`,qn=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Jn=e.div`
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
`,Yn=e.div`
  padding-left: 28px;
`;function Xn({onClose:e}){let[t,n]=(0,N.useState)(`gmail`),[r,i]=(0,N.useState)(!0);return(0,P.jsx)(R,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),(0,P.jsxs)(Hn,{children:[(0,P.jsxs)(Un,{children:[(0,P.jsx)(z,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,P.jsx)(B,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,P.jsxs)(Wn,{children:[(0,P.jsx)(Gn,{children:`Choose your support email provider`}),(0,P.jsxs)(Kn,{children:[(0,P.jsxs)(qn,{children:[(0,P.jsx)(y,{children:(0,P.jsx)(A,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,P.jsx)(C,{children:`Gmail`})})}),t===`gmail`&&(0,P.jsx)(Yn,{children:(0,P.jsx)(y,{children:(0,P.jsx)(ne,{checked:r,onChange:e=>i(e.target.checked),children:(0,P.jsx)(C,{children:`Create tickets from last 50 emails`})})})})]}),(0,P.jsx)(Jn,{children:(0,P.jsx)(`img`,{src:g,alt:``})})]}),(0,P.jsxs)(Kn,{children:[(0,P.jsx)(qn,{children:(0,P.jsx)(y,{children:(0,P.jsx)(A,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,P.jsx)(C,{children:`Microsoft Exchange`})})})}),(0,P.jsx)(Jn,{children:(0,P.jsx)(`img`,{src:_,alt:``})})]}),(0,P.jsx)(Kn,{children:(0,P.jsx)(qn,{children:(0,P.jsx)(y,{children:(0,P.jsxs)(A,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,P.jsx)(C,{children:`Another email`}),(0,P.jsx)(ve,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,P.jsxs)(it,{children:[(0,P.jsx)(ut,{type:`button`,onClick:e,children:`Close`}),(0,P.jsx)(dt,{type:`button`,onClick:e,children:`Next`})]})]})})}var Zn=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Qn=e.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,$n=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,er=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,tr=e.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${F.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,nr=e.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${F.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,rr=e.button`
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
`,ir=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`;function ar({onClose:e}){return(0,P.jsx)(R,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),(0,P.jsxs)(Zn,{children:[(0,P.jsxs)(Un,{children:[(0,P.jsx)(z,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,P.jsx)(B,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,P.jsxs)(Qn,{children:[(0,P.jsxs)($n,{children:[(0,P.jsx)(ir,{children:`Send an email invite`}),(0,P.jsx)(tr,{type:`email`,"aria-label":`Send an email invite`})]}),(0,P.jsxs)($n,{children:[(0,P.jsxs)(er,{children:[(0,P.jsx)(ir,{children:`Give them a role`}),(0,P.jsx)(w,{"aria-hidden":`true`,width:16,height:16})]}),(0,P.jsxs)(nr,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,P.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,P.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,P.jsx)(rr,{type:`button`,children:`+ Add`})]})]}),(0,P.jsxs)(it,{children:[(0,P.jsx)(ut,{type:`button`,onClick:e,children:`Close`}),(0,P.jsx)(dt,{type:`button`,onClick:e,children:`Invite`})]})]})})}var or={primary:`#191919`,desc:`#797979`},sr=e.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,cr=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,lr=e.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${I.titleFg};
`,ur=e.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,dr=e.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${I.cardBorder};
  border-radius: 8px;
  background: ${F.white};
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
`,fr=e.div`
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
    color: ${I.titleFg};
  }
`,pr=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,mr=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${or.primary};
`,hr=e.p`
  margin: 0;
  height: 32px;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${or.desc};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`,gr=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${F.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,_r=e.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,vr=e.button`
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
`,yr=e(vr)`
  border: none;
  background: transparent;
  color: ${I.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,br=e(vr)`
  border: none;
  background: ${I.emphasisFg};
  color: ${F.white};

  &:hover {
    opacity: 0.9;
  }
`,xr=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:T},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:ue},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:m},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:de},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:E}];function Sr({onClose:e}){return(0,P.jsx)(R,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),(0,P.jsxs)(sr,{children:[(0,P.jsxs)(cr,{children:[(0,P.jsx)(lr,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,P.jsx)(B,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,P.jsx)(ur,{children:xr.map(e=>(0,P.jsxs)(dr,{type:`button`,children:[(0,P.jsx)(fr,{children:e.icon===`file`?(0,P.jsx)(ae,{"aria-hidden":`true`}):(0,P.jsx)(`img`,{src:e.img,alt:``})}),(0,P.jsxs)(pr,{children:[(0,P.jsx)(mr,{children:e.title}),(0,P.jsx)(hr,{children:e.desc})]})]},e.id))})]}),(0,P.jsxs)(gr,{children:[(0,P.jsx)(yr,{type:`button`,onClick:e,children:`Cancel`}),(0,P.jsxs)(_r,{children:[(0,P.jsxs)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,P.jsx)(S,{})]}),(0,P.jsx)(br,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var Cr=544,wr=433,Tr=433,Er=866,H=`cubic-bezier(0.16, 1, 0.3, 1)`,Dr=1e3,Or=620,kr=o`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ar=e.div`
  width: 100%;
  animation: ${kr} 0.32s ${H} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,jr=e.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Mr=e.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?wr:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${F.white};
  border-right: 1px solid ${I.subtleBorder};
  transition: width 0.44s ${H}, opacity 0.32s ${H},
    transform 0.44s ${H};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${I.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Nr=e.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
  width: ${wr}px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    overflow-y: visible;
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,Pr=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Fr=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ir=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,Lr=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Rr=e.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${I.subtleBorder};
  background: ${F.white};
`,zr=e.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Br=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,Vr=e.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${F.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,Hr=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ur=e.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${I.subtleBorder};
  border-radius: 12px;
  background: ${F.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,Wr=e.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,Gr=e.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,Kr=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,qr=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.titleFg};
`,Jr=e.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${I.titleFg};
`,Yr=e.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${I.emphasisFg};
  color: ${F.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Xr=e.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${I.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${I.emphasisFg};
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
`,Zr=e(_n)`
  gap: 4px;
`,Qr=o`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,$r=o`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ei=e(wn)`
  animation: ${Qr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${xn}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ti=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${$r} 0.4s ${H} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ni=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  width: ${({$expanded:e})=>e?Tr:Cr}px;
  transition: width 0.44s ${H};

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ri=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${I.blueBg};
  min-height: 560px;
`,ii=e.div`
  padding: 40px 24px 0;
`,ai=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${F.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,oi=e.div`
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
`,si=e(vn)`
  padding: 32px 72px;
  min-height: ${({$compact:e})=>e?200:380}px;
  transition: min-height 0.44s ${H};

  @media (max-width: 520px) {
    min-height: ${({$compact:e})=>e?160:280}px;
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ci=e(B)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${H}, transform 0.32s ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,li=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${H};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ui=e.div`
  overflow: hidden;
  min-height: 0;
`,di=e.div`
  flex: 1 1 auto;
  min-height: 12px;
`,fi=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,pi=e(An)`
  animation-delay: ${({$index:e})=>e*Cn}ms;
`,mi=520,hi=600,gi=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:v},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:D},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:ee}];function _i({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i}){let[a,o]=(0,N.useState)(!1),[s,c]=(0,N.useState)(`professional`),[l,u]=(0,N.useState)(!1),[d,f]=(0,N.useState)(!1),[p,m]=(0,N.useState)(!1),h=(0,N.useRef)(0);return(0,N.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,N.useEffect)(()=>{if(p)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){u(!0),f(!0);return}u(!1),f(!1);let e=[window.setTimeout(()=>u(!0),mi),window.setTimeout(()=>f(!0),hi)];return()=>e.forEach(e=>window.clearTimeout(e))},[p]),(0,P.jsx)(R,{width:p?i??Dr:a?Er:Cr,onClose:e,labelledBy:a?`welcome-agent-customize-title`:`welcome-agent-title`,instantOverlay:!0,slowEnter:!0,children:e=>{let i=()=>{m(e=>e||(h.current=window.setTimeout(()=>t?.(),Or),!0))};return p?(0,P.jsx)(Ar,{ref:n,children:r?(0,P.jsx)(r,{}):(0,P.jsx)(M,{})}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,P.jsx)(j,{})}),(0,P.jsxs)(jr,{children:[(0,P.jsxs)(Mr,{$open:a,"aria-hidden":!a,children:[(0,P.jsxs)(Nr,{children:[(0,P.jsxs)(Pr,{children:[(0,P.jsx)(z,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,P.jsx)(B,{children:`We gave it starting info from your website. Ask it a question! You can edit anytime.`})]}),(0,P.jsxs)(Fr,{children:[(0,P.jsx)(Ir,{children:`Customize tone and voice`}),(0,P.jsxs)(Lr,{children:[(0,P.jsxs)(zr,{children:[(0,P.jsx)(Br,{children:`AI agent name`}),(0,P.jsx)(Vr,{children:`AI agent`})]}),(0,P.jsxs)(zr,{$gap:12,children:[(0,P.jsx)(Br,{children:`Conversation style`}),(0,P.jsx)(Hr,{children:gi.map(e=>(0,P.jsxs)(Ur,{children:[(0,P.jsx)(Wr,{"aria-hidden":`true`,children:(0,P.jsx)(Gr,{src:e.img,alt:``})}),(0,P.jsxs)(Kr,{children:[(0,P.jsx)(qr,{children:e.title}),e.sub&&(0,P.jsx)(Jr,{children:e.sub})]}),s===e.id?(0,P.jsxs)(Yr,{children:[(0,P.jsx)(x,{"aria-hidden":`true`}),`Selected`]}):(0,P.jsx)(Xr,{type:`button`,onClick:()=>c(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,P.jsx)(Rr,{children:(0,P.jsx)(V,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,P.jsx)(ni,{$expanded:a,children:a?(0,P.jsxs)(ri,{children:[(0,P.jsx)(ii,{children:(0,P.jsx)(ai,{children:`Ask your AI agent questions`})}),(0,P.jsxs)(oi,{children:[(0,P.jsxs)(ei,{children:[(0,P.jsx)(Tn,{"aria-hidden":`true`}),(0,P.jsxs)(En,{children:[(0,P.jsx)(Dn,{children:`AI agent`}),(0,P.jsx)(On,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,P.jsx)(di,{"aria-hidden":`true`}),(0,P.jsx)(li,{$open:d,children:(0,P.jsx)(ui,{children:(0,P.jsxs)(ti,{children:[(0,P.jsx)(fi,{children:Pn.map((e,t)=>(0,P.jsx)(pi,{type:`button`,$index:t,children:e},e))}),(0,P.jsxs)(jn,{children:[(0,P.jsx)(Mn,{children:`Ask AI agent a question`}),(0,P.jsx)(Nn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(Zr,{children:[(0,P.jsx)(z,{id:`welcome-agent-title`,children:`Let’s start with AI answering questions`}),(0,P.jsx)(ci,{$visible:l,"aria-hidden":!l,children:`We gave it starting info from your website. Ask it a question!`})]}),(0,P.jsxs)(si,{$compact:!d,children:[(0,P.jsxs)(ei,{children:[(0,P.jsx)(Tn,{"aria-hidden":`true`}),(0,P.jsxs)(En,{children:[(0,P.jsx)(Dn,{children:`AI agent`}),(0,P.jsx)(On,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,P.jsx)(di,{"aria-hidden":`true`}),(0,P.jsx)(li,{$open:d,children:(0,P.jsx)(ui,{children:(0,P.jsxs)(ti,{children:[(0,P.jsx)(fi,{children:Pn.map((e,t)=>(0,P.jsx)(pi,{type:`button`,$index:t,children:e},e))}),(0,P.jsxs)(jn,{children:[(0,P.jsx)(Mn,{children:`Ask AI agent a question`}),(0,P.jsx)(Nn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!a&&(0,P.jsxs)(it,{children:[(0,P.jsx)(rt,{href:`#`,onClick:e=>{e.preventDefault(),o(!0)},children:`Customize tone and voice`}),(0,P.jsx)(V,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var vi=e.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;e.div`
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
`;var yi=e.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,bi=e.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;e.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,e.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${I.successBg};
  color: ${F.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.emphasisFg};
`;var xi=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${I.emphasisFg};
  color: ${F.white};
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
`,Si=e.div`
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
`,Ci=e.span`
  display: inline-flex;
  color: #03363d;

  svg {
    width: 45px;
    height: 45px;
  }
`,wi=e.span`
  display: block;
  margin-top: 8px;
  font-size: 32px;
  line-height: 1;
`,Ti=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;

  @media (max-width: 900px) {
    align-items: center;
  }
`,Ei=e(it)`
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
`,Di=e.img`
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
`;function Oi({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,P.jsx)(R,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(vi,{children:[(0,P.jsxs)(Si,{children:[(0,P.jsx)(Ti,{children:(0,P.jsx)(Ci,{"aria-hidden":`true`,children:(0,P.jsx)(Be,{})})}),(0,P.jsxs)(z,{id:`v4-completion-title`,children:[`You've seen only some of what Zendesk can do`,` `,(0,P.jsx)(wi,{role:`img`,"aria-label":`Celebrate`,children:`🎉`})]}),(0,P.jsx)(B,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,P.jsxs)(yi,{"aria-hidden":`true`,children:[(0,P.jsx)(bi,{}),(0,P.jsx)(Di,{src:k,alt:``})]})]}),(0,P.jsxs)(Ei,{children:[(0,P.jsx)(V,{type:`button`,onClick:e,children:`See plan options`}),(0,P.jsx)(xi,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var ki=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,Ai=e.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${I.emphasisFg};
`,ji=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.emphasisFg};
`,Mi=e.div`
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
`,Ni=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?F.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,Pi=e.div`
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
`,Fi=e.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${I.emphasisFg};
`,Ii=e.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,Li=e.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${I.emphasisFg};
`,Ri=e.div`
  font-size: 12px;
  line-height: 16px;
  color: ${I.emphasisFg};
`,zi=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${I.emphasisFg};
  color: ${F.white};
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
`,Bi=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.emphasisFg};
`,Vi=e.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Hi=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${I.emphasisFg};
`,Ui=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Wi=e.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${I.emphasisFg};
`,Gi=e.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${I.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${I.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,Ki=e.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,qi=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${I.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ji=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Yi({onNotNow:e,onClose:t}){return(0,P.jsx)(R,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(ki,{children:[(0,P.jsx)(Ai,{id:`reco-title`,children:`Compare plans for Joe’s Coffee`}),(0,P.jsx)(ji,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,P.jsx)(Mi,{children:Ji.map(e=>(0,P.jsxs)(Ni,{$recommended:e.recommended,children:[e.tag&&(0,P.jsx)(Pi,{children:e.tag}),(0,P.jsx)(Fi,{children:e.name}),(0,P.jsxs)(Ii,{children:[(0,P.jsx)(Li,{children:e.price}),(0,P.jsxs)(Ri,{children:[`per agent / month`,(0,P.jsx)(`br`,{}),`billed annually`]})]}),(0,P.jsx)(zi,{type:`button`,children:`Select plan`}),(0,P.jsx)(Bi,{children:e.desc}),(0,P.jsx)(Vi,{}),(0,P.jsx)(Hi,{children:e.featuresTitle}),(0,P.jsx)(Ui,{children:e.features.map(e=>(0,P.jsxs)(Wi,{children:[e.ai&&(0,P.jsxs)(Gi,{children:[(0,P.jsx)(Ee,{}),`AI`]}),(0,P.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,P.jsxs)(Ki,{children:[(0,P.jsx)(rt,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,P.jsx)(qi,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var U=c,W={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Xi=U.white,Zi=U.white;U.white,U.white;var G=`cubic-bezier(0.16, 1, 0.3, 1)`,Qi=`cubic-bezier(0.33, 0, 0.2, 1)`,K=360,$i=720,ea=1e3,ta=216,na=392,ra=`100%`,ia=l`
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
`;o`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var aa=o`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,oa=o`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,sa=560,ca=o`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,la=o`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-6px) scale(0.99);
  }
`,ua=o`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,da=o`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,fa=o`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,pa=o`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,ma=o`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,ha=e.article`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${U.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px 8px;
  }
`,ga=e.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,_a=e.section`
  margin-bottom: 24px;
`,va=e.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ya=e(re)`
  width: 18px;
  height: 18px;
  color: ${W.accent};
  flex-shrink: 0;
`,ba=e.ul`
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
`,xa=e.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${W.emphasis};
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
`;function Sa(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Ca({children:e}){let t=Sa();return(0,P.jsx)(xa,{type:`button`,onMouseMove:t,children:e})}var wa=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${W.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function Ta({children:e,icon:t,...n}){let r=Sa();return(0,P.jsxs)(xa,{type:`button`,onMouseMove:r,...n,children:[t&&(0,P.jsx)(wa,{children:(0,P.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ea=e.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${U.white};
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
`;function Da({children:e,icon:t,...n}){return(0,P.jsxs)(Ea,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,P.jsx)(t,{"aria-hidden":`true`}),e]})}var Oa=e.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  margin-bottom: 20px;
`,ka=e.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`,Aa=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ja=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
`,Ma=e.div`
  width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,Na=e.div`
  height: 100%;
  background: ${W.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Pa=e(Se)`
  && {
    margin: 0;
    color: ${W.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Fa=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${U.white};
  border: 1px solid ${W.cardBorder};
  border-radius: 16px;
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Ia=e.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: min-content;
  display: flex;
  flex-direction: column;
  background: ${U.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
  }
`,La=e.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,Ra=e.div`
  position: absolute;
  left: 0;
  width: ${ra};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?Zi:Xi};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${K}ms ${G},
    height ${K}ms ${G};

  ${({$wiping:e})=>e&&r`
      animation: ${aa} ${$i}ms ${Qi} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,za=e.li`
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
    ${({$open:e})=>e?W.inputBorder:W.cardBorder};
  isolation: isolate;
  background: ${({$open:e,$done:t})=>e?t?W.green100:W.blue100:`transparent`};

  /* Closed rows stay opaque white so the glow cannot show through. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({$open:e})=>e?`transparent`:U.white};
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
`,Ba=e.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${ta}px;
  height: ${ta}px;
  pointer-events: none;
  z-index: 0;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Va=e.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  width: ${ta}px;
  height: ${ta}px;
  pointer-events: none;
  z-index: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Ha=e.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${W.linkFg};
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
`,Ua=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
  animation: ${oa} ${K}ms ${G} both;

  @media (max-width: 480px) {
    padding-left: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Wa=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${K}ms ${G};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ga=e.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 480px) {
    gap: 16px;
  }
`,Ka=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0 0 0 10px;
  box-sizing: border-box;
  animation: ${oa} ${K}ms ${G} both;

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
`,qa=e.span`
  display: inline-flex;
  transition: transform ${K}ms ${G};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ja=e.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&r`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Ya=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Xa=e.button`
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
    color: ${({$done:e})=>e?W.successFg:U.grey[600]};
  }

  ${({$done:e})=>e&&r`
      animation: ${ma} 0.32s ${G} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Za=e.button`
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
  color: ${U.grey[600]};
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
`,Qa=e.button`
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
`,$a=e(Qa)`
  height: 40px;
  padding: 10px 16px;
  background: ${W.emphasis};
  color: ${U.white};
`,eo=e(Qa)`
  background: transparent;
  color: ${W.emphasis};
`,to=e.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${U.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${W.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,no=e.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,ro=e.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.emphasis};
  white-space: nowrap;
`,io=e.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${W.eyebrowFg};
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,ao=e.span`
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
    color: ${W.eyebrowFg};
  }
`,oo=e.span`
  display: block;
  max-width: 148px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  letter-spacing: -0.0004px;
  text-align: center;
  color: ${W.eyebrowFg};

  & > span {
    white-space: nowrap;
  }
`;function so(e){let t=e.match(/^(.*\.)([^.]+\.[^.]+)$/);return t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`span`,{children:t[1]}),(0,P.jsx)(`wbr`,{}),(0,P.jsx)(`span`,{children:t[2]})]}):e}var co=o`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,lo=o`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,uo=e.div`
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
  background: ${U.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?r`
          ${lo} 0.22s ease-in both
        `:r`
          ${co} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fo=e.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${W.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,po=e.div`
  flex: 1 1 0;
  min-width: 0;
`,mo=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${W.successFg};
`,ho=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${W.emphasis};
`,go=e.button`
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
  color: ${U.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,_o=3200,vo=220;function yo({onDismiss:e}){let[t,n]=(0,N.useState)(!1);return(0,N.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),_o);return()=>window.clearTimeout(e)},[]),(0,N.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,vo);return()=>window.clearTimeout(n)},[t,e]),(0,P.jsxs)(uo,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,P.jsx)(fo,{"aria-hidden":`true`,children:(0,P.jsx)(O,{})}),(0,P.jsxs)(po,{children:[(0,P.jsx)(mo,{children:`Copied email to clipboard`}),(0,P.jsx)(ho,{children:`Send an email to see how your support is shaping up`})]}),(0,P.jsx)(go,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,P.jsx)(j,{})})]})}var bo={primary:$a,basic:eo};function xo(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,P.jsx)(Da,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,P.jsx)(Ta,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,P.jsxs)(to,{type:`button`,onClick:e.onClick,...t,children:[(0,P.jsx)(Me,{"aria-hidden":`true`}),(0,P.jsxs)(no,{children:[(0,P.jsx)(ro,{children:e.label}),(0,P.jsx)(io,{children:e.sublabel})]})]},e.label);let n=bo[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,P.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,P.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,P.jsx)(i,{"aria-hidden":`true`})]},e.label)}function So(e){return(0,P.jsx)(To,{children:e.map(e=>(0,P.jsxs)(Eo,{children:[(0,P.jsx)(Do,{children:e.heading}),xo({...e,sublabel:void 0}),e.sublabel&&(0,P.jsx)(oo,{children:so(e.sublabel)})]},e.heading))})}function Co(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,P.jsxs)(To,{children:[t&&(0,P.jsxs)(Eo,{children:[(0,P.jsx)(Do,{children:`For admins like you`}),xo(t)]}),n&&(0,P.jsxs)(Eo,{children:[(0,P.jsx)(Do,{children:`For your team`}),xo(n)]})]})}var wo=(0,N.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},m=(0,P.jsxs)(Ya,{"data-accordion-chrome":!0,$open:t,children:[t?(0,P.jsx)(oe,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,P.jsx)(ge,{tag:`h3`,style:{margin:0,color:W.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,P.jsx)(Se,{style:{margin:0,color:W.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,P.jsxs)(za,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,P.jsx)(Va,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,P.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,P.jsxs)(Ja,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,P.jsx)(Xa,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,P.jsx)(De,{"aria-hidden":`true`}):(0,P.jsx)(Pe,{"aria-hidden":`true`})}),m,(0,P.jsx)(Za,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,P.jsx)(qa,{$open:t,"aria-hidden":`true`,children:(0,P.jsx)(p,{})})})]}),(0,P.jsx)(Wa,{$open:t,children:(0,P.jsxs)(Ga,{children:[t&&s.length>0&&(0,P.jsxs)(Ka,{children:[c===`copilot-columns`?Co(s):c===`headed-columns`?So(s):s.map(e=>xo(e)),c!==`headed-columns`&&s.filter(e=>e.variant===`share-email`&&e.sublabel).map(e=>(0,P.jsx)(ao,{children:e.sublabel},e.sublabel))]}),t&&(0,P.jsx)(Ua,{children:(0,P.jsx)(Ha,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),To=e.div`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 32px;
  align-items: start;
  width: 100%;

  @media (max-width: 480px) {
    justify-content: space-evenly;
    gap: 8px;
  }
`,Eo=e.div`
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
`,Do=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${W.emphasis};
`,Oo=e.aside`
  position: relative;
  flex: 0 0 ${na}px;
  width: ${na}px;
  min-width: ${na}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border-left: 1px solid ${W.visualBorder};
  overflow: hidden;

  @media (max-width: 1024px) {
    ${({$fixedSide:e})=>e?``:`
    flex: none;
    width: 100%;
    min-width: 0;
    border-left: none;
    border-top: 1px solid ${W.visualBorder};
    min-height: 280px;
    `}
  }

  @media (max-width: 640px) {
    display: ${({$fixedSide:e})=>e?`block`:`none`};
  }
`,ko=e.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${sa}ms ${G}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ao=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,jo=e.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e,$duration:t})=>e?r`${e} ${t??K}ms ${t?`cubic-bezier(0.33, 0, 0.2, 1)`:G} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Mo(e,t){return e&&t?W.green100:W.blue200}var No=[`What can copilot do?`,`Help me get started`],Po={"ai-agent":se,knowledge:Te,copilot:pe,default:Ie},Fo={"ai-agent":xe,knowledge:fe,copilot:_e},Io=`support@joescoffee.zendesk.com`;function Lo(e){return e?[{label:`Ask AI agent customer questions`,icon:Fe,variant:`primary`}]:[{label:`Create an AI agent`,icon:Fe,variant:`primary`}]}function Ro(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function zo(e,t=!1){return e.id===`ai-agent`?Ro(t):e.description}var q=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Fe,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Ne,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`ticket`,title:`Try a real ticket`,description:`Connect your email, or start with one we made for you.`,layout:`headed-columns`,actions:[{heading:`Already have one`,label:`Connect email`,icon:Ae,variant:`primary`},{heading:`Need one now`,label:`Copy address`,sublabel:Io,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:je,variant:`primary`}]}],Bo=q.length;function Vo(e){return e?q.findIndex(t=>t.id===e):-1}function Ho(e){return e===`knowledge`}function Uo(e){return e===`copilot`}var Wo=`idle`;function Go(e,t){return e&&t?t:Wo}function Ko(e){return e===Wo?Le:Po[e]||Po.default}function qo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function Jo({aiGlowOpen:e,openRowDone:t}){return e?(0,P.jsx)(Ba,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,P.jsx)(`img`,{src:t?Re:ze,alt:``})}):null}function Yo({taskId:e,active:t,done:n,forceDirection:r,fixedSide:i=!1,revealMs:a}){let o=Go(t,e),s=(0,N.useRef)(o),c=(0,N.useRef)(!0),l=a??K,u=typeof a==`number`,[d,f]=(0,N.useState)(!1),[p,m]=(0,N.useState)({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:u});(0,N.useEffect)(()=>{f(!0)},[]),(0,N.useLayoutEffect)(()=>{if(c.current){c.current=!1,s.current=o;return}let e=s.current;if(e===o)return;let t=Vo(e===Wo?null:e),n=Vo(o===Wo?null:o),i=1;r===1||r===-1?i=r:t<0&&n>=0?i=1:n<0&&t>=0?i=-1:n>t?i=1:n<t&&(i=-1),m({outgoingVisualKey:e||null,incomingVisualKey:o,direction:i,animateEnter:e===Wo});let a=window.setTimeout(()=>{m({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:!1}),s.current=o},l);return()=>window.clearTimeout(a)},[o,r,l]);let h=Mo(t,n),g=p.incomingVisualKey??o,_=g===Wo,v=Ho(g),y=Uo(g),b=u?ca:p.direction>0?ua:da,x=u?la:p.direction>0?fa:pa;return(0,P.jsxs)(Oo,{$fixedSide:i,"aria-label":`Task preview`,children:[(0,P.jsx)(ko,{$color:h,$animate:d}),(0,P.jsxs)(Ao,{children:[p.outgoingVisualKey&&(0,P.jsx)(jo,{$layered:!0,$idleVisual:p.outgoingVisualKey===Wo,$copilotVisual:Uo(p.outgoingVisualKey),$knowledgeVisual:Ho(p.outgoingVisualKey),$animation:x,$duration:u?l:void 0,src:Ko(p.outgoingVisualKey),alt:``}),g&&(0,P.jsx)(jo,{$layered:!!p.outgoingVisualKey,$idleVisual:_,$copilotVisual:y,$knowledgeVisual:v,$animation:p.outgoingVisualKey||p.animateEnter?b:void 0,$duration:u?l:void 0,src:Ko(g),alt:_?``:Fo[g]??``})]})]})}function Xo(){let e=q[0];return(0,P.jsx)(La,{children:(0,P.jsx)(wo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:zo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function Zo({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,initialModal:i=null}){let a=e>(0,N.useRef)(e).current,o=r&&!a,[s,c]=(0,N.useState)(()=>r?null:q[0].id),[l,u]=(0,N.useState)({}),[d,f]=(0,N.useState)(null),[p,m]=(0,N.useState)(i===`ask-agent`?`ask-agent`:null),[h,g]=(0,N.useState)(!1),_=(0,N.useRef)(l),v=(0,N.useRef)(0),y=(0,N.useRef)(null),[b,x]=(0,N.useState)(null),[S,C]=(0,N.useState)(null),w=(0,N.useCallback)(e=>e===`ai-agent`?a||!!l[`ai-agent`]:!!l[e],[a,l]),T=(0,N.useCallback)(()=>{let e=y.current,{openRowGradient:t,aiGlowOpen:n}=qo(e,s);x(t),C(n)},[s]);(0,N.useEffect)(()=>{_.current=l},[l]),(0,N.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,N.useEffect)(()=>{if(!d)return;let e=window.setTimeout(()=>f(null),$i);return()=>window.clearTimeout(e)},[d]),(0,N.useEffect)(()=>{!a||!t||(u(e=>({...e,"ai-agent":!0})),c(`knowledge`))},[a,t]);let ee=s?w(s):!1,E=e=>{c(t=>t===e?null:e)},D=(e,t)=>{if(t.stopPropagation(),l[e]){window.clearTimeout(v.current),f(null),u(t=>({...t,[e]:!1})),c(e);return}f(e),u(t=>({...t,[e]:!0})),window.clearTimeout(v.current),v.current=window.setTimeout(()=>{let t=_.current,n=q.findIndex(t=>t.id===e),r=[...q.slice(n+1),...q.slice(0,n)].find(e=>!t[e.id]);r&&c(r.id)},ea)},te=q.reduce((e,t)=>t.id===`ai-agent`?e+(a||l[`ai-agent`]?1:0):e+ +!!l[t.id],0),O=te===Bo,[k,A]=(0,N.useState)(!1),[j,ne]=(0,N.useState)(!1),[re,ie]=(0,N.useState)(!1),ae=(0,N.useRef)(!1);(0,N.useEffect)(()=>{O&&!ae.current&&(ae.current=!0,A(!0))},[O]);let M=(0,N.useCallback)(()=>{A(!1),ne(!0)},[]),se=(0,N.useCallback)(()=>{A(!1),ie(!0)},[]),ce=(0,N.useCallback)(()=>{ne(!1),A(!0)},[]),le=(0,N.useCallback)(()=>{ne(!1),ie(!0)},[]);(0,N.useLayoutEffect)(()=>{T();let e=y.current;if(!e)return;let t=s?e.querySelector(`[data-v7-accordion-item][data-task-id="${s}"]`):null,n=new ResizeObserver(T);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,T),()=>{n.disconnect(),window.removeEventListener(`resize`,T)}},[s,T,a,t,d,l]);let ue=(0,N.useCallback)(async()=>{try{await navigator.clipboard.writeText(Io)}catch{let e=document.createElement(`textarea`);e.value=Io,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}g(!0)},[]),de=(0,N.useCallback)(()=>g(!1),[]),fe=(e,t=!1)=>(e.id===`ai-agent`?Lo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>m(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>m(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>m(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>m(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>m(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:ue}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>m(`invite-team`)}:t),pe=e=>{let i=e.id===`ai-agent`;if(i&&r&&!a)return(0,P.jsx)(wo,{taskId:e.id,open:s===e.id,done:!1,wiping:!1,title:e.title,description:zo(e,!1),actions:fe(e,!1),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);if(i&&a)return(0,P.jsx)(wo,{taskId:e.id,ref:n,hidden:!t,open:s===e.id,done:!0,wiping:!1,title:e.title,description:zo(e,!0),actions:fe(e,!0),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id);let c=!o&&s===e.id,u=e.id===`ai-agent`?w(`ai-agent`):!!l[e.id];return(0,P.jsx)(wo,{taskId:e.id,open:c,done:u,wiping:d===e.id,title:e.title,description:zo(e,u),actions:fe(e,u),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>D(e.id,t)},e.id)},me=o&&s===`ai-agent`,he=me?`ai-agent`:s,_e=me||!o&&!!s,ve=me?!1:he?w(he):!1;return re?(0,P.jsx)(As,{}):(0,P.jsxs)(ha,{"aria-labelledby":`launchpad-heading`,children:[(0,P.jsx)(ia,{}),(0,P.jsx)(ts,{}),(0,P.jsx)(ns,{}),(0,P.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,P.jsxs)(Oa,{children:[(0,P.jsxs)(ka,{children:[(0,P.jsxs)(Aa,{children:[(0,P.jsx)(oe,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:W.defaultFg},children:`Set up your trial essentials`}),(0,P.jsx)(ge,{style:{margin:0,color:W.descFg},children:`We've started your trial with content from your website. Keep going to see more.`})]}),(0,P.jsxs)(Pa,{children:[te,` of `,Bo,` completed`]})]}),(0,P.jsx)(ja,{children:(0,P.jsx)(Ma,{role:`meter`,"aria-label":`Trial essentials completed`,"aria-valuemin":0,"aria-valuemax":Bo,"aria-valuenow":te,children:(0,P.jsx)(Na,{style:{width:`${te/Bo*100}%`}})})})]}),(0,P.jsxs)(Fa,{children:[(0,P.jsxs)(Ia,{ref:y,children:[(0,P.jsx)(Jo,{aiGlowOpen:S,openRowDone:ee}),b&&d===s&&(0,P.jsx)(Ra,{$top:b.top,$height:b.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,P.jsx)(La,{"data-v7-accordion":!0,children:q.map(e=>pe(e))})]}),(0,P.jsx)(Yo,{taskId:he,active:_e,done:ve})]})]}),p===`articles`&&(0,P.jsx)(gn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>m(null),onResolved:()=>m(null)}),p===`add`&&(0,P.jsx)(Sr,{onClose:()=>m(null)}),p===`ask-agent`&&(0,P.jsx)(Vn,{onClose:()=>m(null)}),p===`example-ticket`&&(0,P.jsx)(Bn,{onClose:()=>m(null)}),p===`connect-email`&&(0,P.jsx)(Xn,{onClose:()=>m(null)}),p===`invite-team`&&(0,P.jsx)(ar,{onClose:()=>m(null)}),k&&!j&&(0,P.jsx)(Oi,{onSeePlans:M,onKeepExploring:se,onClose:()=>A(!1)}),j&&(0,P.jsx)(Yi,{onNotNow:le,onClose:ce}),h&&(0,Ge.createPortal)((0,P.jsx)(yo,{onDismiss:de}),document.body)]})}var Qo=()=>Object.fromEntries(q.map(e=>[e.id,!0]));function $o(){let[e,t]=(0,N.useState)(null),[n,r]=(0,N.useState)(Qo),[i,a]=(0,N.useState)(null),[o,s]=(0,N.useState)(null),[c,l]=(0,N.useState)(!1),u=(0,N.useRef)(null),[d,f]=(0,N.useState)(null),[p,m]=(0,N.useState)(null),h=(0,N.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=qo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,N.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),$i);return()=>window.clearTimeout(e)},[i]),(0,N.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,N.useCallback)(async()=>{try{await navigator.clipboard.writeText(Io)}catch{let e=document.createElement(`textarea`);e.value=Io,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,N.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?Lo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>s(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ia,{}),(0,P.jsxs)(Fa,{children:[(0,P.jsxs)(Ia,{ref:u,children:[(0,P.jsx)(Jo,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,P.jsx)(Ra,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,P.jsx)(La,{"data-v7-accordion":!0,children:q.map(t=>{let r=!!n[t.id];return(0,P.jsx)(wo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:zo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,P.jsx)(Yo,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,P.jsx)(gn,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,P.jsx)(Sr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,P.jsx)(Vn,{onClose:()=>s(null)}),o===`example-ticket`&&(0,P.jsx)(Bn,{onClose:()=>s(null)}),o===`connect-email`&&(0,P.jsx)(Xn,{onClose:()=>s(null)}),o===`invite-team`&&(0,P.jsx)(ar,{onClose:()=>s(null)}),c&&(0,Ge.createPortal)((0,P.jsx)(yo,{onDismiss:b}),document.body)]})}var es=ha;function ts(){return(0,P.jsxs)(ga,{children:[(0,P.jsx)(Se,{style:{margin:0,color:W.eyebrowFg},children:`Launchpad`}),(0,P.jsx)(le,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:W.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function ns(){return(0,P.jsxs)(_a,{children:[(0,P.jsxs)(va,{children:[(0,P.jsx)(oe,{tag:`h2`,style:{margin:0,color:W.defaultFg},children:`Get help from admin copilot`}),(0,P.jsx)(ya,{"aria-hidden":`true`})]}),(0,P.jsx)(ba,{children:No.map(e=>(0,P.jsx)(`li`,{children:(0,P.jsx)(Ca,{children:e})},e))})]})}var rs=c,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},is=1800,as=110,os=`cubic-bezier(0.16, 1, 0.3, 1)`,ss=392,cs=o`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ls=e.section`
  animation: ${cs} 0.55s ${os} both;
  animation-delay: ${({$index:e=0})=>e*as}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,us=e.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,ds=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,fs=e.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${J.cardBorder};
  border-radius: 16px;
  background: ${rs.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,ps=e.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,ms=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,hs=e.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,gs=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,_s=e.div`
  display: flex;
  border-bottom: 1px solid ${J.cardBorder};
`,vs=e.button`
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
`,ys=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${rs.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,bs=e.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${J.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${rs.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${J.cardBorder};
    border-bottom: none;
  }
`,xs=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${J.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Ss=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Cs=e(Se)`
  && {
    margin: 0;
    color: ${J.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,ws=e.button`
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
  color: ${rs.grey[600]};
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
`,Ts=e.div`
  flex: 0 0 ${ss}px;
  width: ${ss}px;
  min-width: ${ss}px;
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
`,Es=[`{More stuff}`,`Trial essentials`];Es[0];var Ds=Es[1],Os=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function ks(){let[e,t]=(0,N.useState)(Es[0]);return(0,P.jsxs)(es,{"aria-label":`Launchpad`,children:[(0,P.jsx)(ls,{$index:0,children:(0,P.jsx)(ts,{})}),(0,P.jsxs)(us,{children:[(0,P.jsx)(ls,{$index:1,children:(0,P.jsx)(ns,{})}),(0,P.jsx)(ls,{$index:2,children:(0,P.jsxs)(ds,{children:[(0,P.jsx)(oe,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Team performance`}),(0,P.jsxs)(fs,{children:[(0,P.jsx)(ps,{children:(0,P.jsx)(he,{"aria-hidden":`true`})}),(0,P.jsxs)(ms,{children:[(0,P.jsx)(ge,{isBold:!0,style:{margin:0,color:J.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,P.jsx)(ge,{style:{margin:0,color:J.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,P.jsx)(ls,{$index:3,children:(0,P.jsxs)(ds,{children:[(0,P.jsx)(hs,{children:(0,P.jsxs)(gs,{children:[(0,P.jsx)(oe,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Keep exploring`}),(0,P.jsx)(Se,{style:{margin:0,color:J.descFg},children:`Get the most out of your x-day trial`})]})}),(0,P.jsx)(_s,{role:`tablist`,children:Es.map(n=>(0,P.jsx)(vs,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Ds?(0,P.jsx)($o,{}):(0,P.jsxs)(ys,{children:[(0,P.jsx)(bs,{children:Os.map(e=>(0,P.jsxs)(xs,{children:[(0,P.jsxs)(Ss,{children:[(0,P.jsx)(ge,{style:{margin:0,color:J.defaultFg},children:e.title}),(0,P.jsx)(Cs,{children:e.subtitle})]}),(0,P.jsx)(ws,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,P.jsx)(p,{"aria-hidden":`true`})})]},e.id))}),(0,P.jsx)(Ts,{"aria-hidden":`true`,children:(0,P.jsx)(`img`,{src:Ie,alt:``})})]})]})})]})]})}function As(){let[e,t]=(0,N.useState)(!1);return(0,N.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),is);return()=>window.clearTimeout(e)},[]),e?(0,P.jsx)(ks,{}):(0,P.jsx)(ye,{})}function js(e){return e.split(/\s+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function Ms(e=``){let t=String(e).trim();if(!t)return`example.com`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./i,``)}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]||`example.com`}}function Ns(e){let t=(e.split(`.`)[0]||`your business`).replace(/[-_]+/g,` `);if(/coffee/i.test(t)&&!/\s/.test(t)){let e=t.replace(/coffee/i,``);return e.toLowerCase().endsWith(`s`)?`${js(e.slice(0,-1))}'s Coffee`:`${js(e)} Coffee`}return js(t)}function Ps(e){let t=Ms(e),n=Ns(t),r=/coffee|cafe|roast|espresso/i.test(t+n),i=r||/shop|store|retail|wear|fashion/i.test(t),a=`Welcome to ${n}`,o=r?`${n} helps neighborhood shops serve great drinks with less wait. We handle orders, memberships, and everyday questions so your team can stay on the floor.`:`${n} is ready to help customers get answers fast. We pulled the essentials from ${t} so your trial starts with content that matches what you do.`,s=r?[{title:`Return & exchange policy`,sub:`Just drafted`},{title:`Shipping times & regions`,sub:`Just drafted`},{title:`Store hours & locations`,sub:`Just drafted`}]:[{title:`About ${n}`,sub:`Just drafted`},{title:`Getting started with support`,sub:`Just drafted`},{title:`Contact & hours`,sub:`Just drafted`}],c=i?`Where is my order #4821?`:`Question about ${n}`,l=i?`Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`:`Thanks for reaching out! Here's what I found, and next steps if you still need help.`,u=i?[`Answer product questions`,`Help with orders`,`Escalate to a human`]:[`Answer common questions`,`Point people to the right help`,`Escalate to a human`];return{host:t,brand:n,overviewTitle:a,overviewBody:o,articles:s,ticketSubject:c,ticketReply:l,ticketFrom:`From Maya · just now`,agentName:`${n} Assistant`,agentSub:`Friendly · grounded in your knowledge`,intents:u,sources:[t,`Help center`],valueHeader:`Ready so far`,valueSub:`For ${n}`}}var Y=c,X={titleFg:`#2f3941`,bodyFg:`#68737d`,border:`#d8dcde`,subtleBorder:`#eae9e8`,canvas:`#dfe8f4`,canvasDone:`#e8f0d8`,headerBg:`#2f3130`,success:`#037f52`,successBg:`#eef8f1`,successBorder:`#b7dfc9`,chipBg:`#f3f6fb`,link:`#1f73b7`,accent:`#8d59b1`,ticketBg:`#f8f9f9`,agentDark:`#16140c`,valuePanelBg:`rgba(255, 255, 255, 0.94)`},Z=`cubic-bezier(0.16, 1, 0.3, 1)`,Fs=`cubic-bezier(0.34, 1.4, 0.64, 1)`,Is=e.aside`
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
`,Ls=e.div`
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
`,Rs=o`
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
`,zs=o`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`,Bs=o`
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`,Vs=o`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Hs=o`
  0% { transform: scale(0.4); opacity: 0; }
  70% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`,Us=o`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`,Ws=o`
  0% { box-shadow: 0 0 0 0 rgba(3, 127, 82, 0); }
  45% { box-shadow: 0 0 0 5px rgba(3, 127, 82, 0.12); }
  100% { box-shadow: 0 6px 16px rgba(12, 12, 13, 0.08); }
`,Gs=o`
  0% { transform: scale(1); }
  40% { transform: scale(1.14); }
  100% { transform: scale(1); }
`,Ks=o`
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,qs=e.div`
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: ${Y.white};
  border: 1px solid ${X.border};
  border-radius: 16px;
  box-shadow: 0 18px 32px rgba(12, 12, 13, 0.14);
  overflow: hidden;
  animation: ${Rs} 0.5s ${Z} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Js=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 44px;
  padding: 0 14px;
  background: ${X.headerBg};
  color: ${Y.white};
`,Ys=e.span`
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
`,Xs=e.span`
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
`,Zs=e.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #5dce8f;
  box-shadow: 0 0 0 3px rgba(93, 206, 143, 0.25);
`,Qs=e.div`
  flex: 1;
  min-height: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
`,$s=e.h3`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  color: ${X.titleFg};
  letter-spacing: -0.2px;
`,ec=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,tc=e.span`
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
`,nc=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: ${X.bodyFg};
  max-width: 52ch;
`,rc=e.span`
  display: inline-block;
  width: 1.5px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: ${X.link};
  animation: ${zs} 0.9s step-end infinite;
`,Q=e.div`
  height: 12px;
  border-radius: 4px;
  width: ${({$w:e})=>e||`100%`};
  background: linear-gradient(90deg, #eef0f2 25%, #f7f8f9 50%, #eef0f2 75%);
  background-size: 200% 100%;
  animation: ${Bs} 1.2s linear infinite;
`,ic=e.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border: 1px solid ${X.subtleBorder};
  border-radius: 10px;
  background: ${Y.white};
  animation: ${Vs} 0.4s ${Z} both;
  animation-delay: ${({$delay:e=0})=>e}ms;
`,ac=e.span`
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
    ${({$done:e})=>e&&r`
        animation: ${Hs} 0.42s ${Fs} both;
      `}
  }
`,oc=e.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,sc=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: ${X.titleFg};
`,cc=e.span`
  font-size: 12px;
  line-height: 16px;
  color: ${X.bodyFg};
`,lc=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`,uc=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border-radius: 10px;
  background: ${X.ticketBg};
  border: 1px solid ${X.subtleBorder};
`,dc=e.span`
  font-size: 15px;
  font-weight: 600;
  color: ${X.titleFg};
`,fc=e.span`
  font-size: 12px;
  color: ${X.bodyFg};
`,pc=e.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid ${X.border};
  border-radius: 10px;
  background: ${Y.white};
`,mc=e.span`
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
`,hc=e.div`
  display: flex;
  align-items: center;
  gap: 14px;
`,gc=e.div`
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
`,_c=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,vc=e.ul`
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,yc=e.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  color: ${({$on:e})=>e?X.titleFg:X.bodyFg};
  opacity: ${({$visible:e})=>e?1:.35};
  transition: opacity 280ms ${Z}, color 280ms ${Z};
`,bc=e.span`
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
    animation: ${({$on:e})=>e?Hs:`none`} 0.4s ${Fs} both;
  }
`,xc=e.div`
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 720px) {
    order: 2;
  }
`,Sc=e.div`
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
  animation: ${Ks} 0.45s ${Z} both;
`,Cc=e.p`
  margin: 0;
  font-size: 16px;
  line-height: 22px;
  font-weight: 600;
  color: ${X.titleFg};
`,wc=e.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${X.bodyFg};
`,Tc=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 6px;
`,Ec=e.span`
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
`,Dc=e.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
`,Oc=e.span`
  font-size: 13px;
  font-weight: 600;
  color: ${X.titleFg};
`,kc=e.section`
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
  animation: ${Us} 0.45s ${Z} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ac=e.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`,jc=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Mc=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 18px;
  font-weight: 600;
  color: ${X.titleFg};
`,Nc=e.span`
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
  animation: ${Gs} 0.45s ${Fs} both;
`,Pc=e.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Fc=e.li`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  background: ${Y.white};
  border: 1px solid ${X.subtleBorder};
  animation:
    ${Vs} 0.4s ${Z} both,
    ${Ws} 0.7s ${Z} both;
  animation-delay: ${({$delay:e=0})=>e}ms, ${({$delay:e=0})=>e}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ic=e.span`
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
    animation: ${Hs} 0.45s ${Fs} both;
  }
`,Lc=e.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Rc=e.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${X.titleFg};
`,zc=e.span`
  font-size: 11px;
  line-height: 14px;
  color: ${X.bodyFg};
`;function Bc(e,t,n){let[r,i]=(0,N.useState)(``);return(0,N.useEffect)(()=>{if(!t){i(``);return}if(typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){i(e);return}i(``);let r=performance.now(),a,o=t=>{let s=Math.min(1,(t-r)/n),c=Math.floor(s*e.length);i(e.slice(0,c)),s<1&&(a=requestAnimationFrame(o))};return a=requestAnimationFrame(o),()=>cancelAnimationFrame(a)},[t,e,n]),r}function Vc({profile:e,active:t,durationMs:n}){let[r,i]=(0,N.useState)(!1),a=Bc(e.overviewBody,t,Math.max(1200,n*.7));return(0,N.useEffect)(()=>{if(!t){i(!1);return}let e=setTimeout(()=>i(!0),280);return()=>clearTimeout(e)},[t]),(0,P.jsxs)(qs,{children:[(0,P.jsxs)(Js,{children:[(0,P.jsxs)(Ys,{children:[(0,P.jsx)(ae,{"aria-hidden":`true`}),`Overview article`]}),(0,P.jsxs)(Xs,{children:[(0,P.jsx)(Zs,{"aria-hidden":`true`}),`Writing now`]})]}),(0,P.jsxs)(Qs,{children:[(0,P.jsx)($s,{children:e.overviewTitle}),(0,P.jsx)(ec,{children:e.sources.map(e=>(0,P.jsx)(tc,{$on:r,children:e},e))}),a?(0,P.jsxs)(nc,{children:[a,a.length<e.overviewBody.length?(0,P.jsx)(rc,{"aria-hidden":`true`}):null]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Q,{$w:`100%`}),(0,P.jsx)(Q,{$w:`92%`}),(0,P.jsx)(Q,{$w:`78%`}),(0,P.jsx)(Q,{$w:`64%`})]})]})]})}function Hc({profile:e,active:t,durationMs:n}){let[r,i]=(0,N.useState)(0),a=e.articles;return(0,N.useEffect)(()=>{if(!t){i(0);return}let e=a.map((e,t)=>setTimeout(()=>i(t+1),Math.round((t+1)/a.length*n*.85)));return()=>e.forEach(clearTimeout)},[t,n,a]),(0,P.jsxs)(qs,{children:[(0,P.jsxs)(Js,{children:[(0,P.jsxs)(Ys,{children:[(0,P.jsx)(He,{"aria-hidden":`true`}),`Knowledge`]}),(0,P.jsxs)(Xs,{children:[(0,P.jsx)(Zs,{"aria-hidden":`true`}),`Publishing`]})]}),(0,P.jsxs)(Qs,{children:[a.slice(0,r).map(e=>(0,P.jsxs)(ic,{$delay:40,children:[(0,P.jsx)(ac,{$done:!0,children:(0,P.jsx)(De,{"aria-hidden":`true`})}),(0,P.jsxs)(oc,{children:[(0,P.jsx)(sc,{children:e.title}),(0,P.jsx)(cc,{children:e.sub})]})]},e.title)),r<a.length?(0,P.jsxs)(ic,{$delay:0,style:{opacity:.55},children:[(0,P.jsx)(ac,{children:(0,P.jsx)(He,{"aria-hidden":`true`})}),(0,P.jsxs)(oc,{children:[(0,P.jsx)(Q,{$w:`70%`}),(0,P.jsx)(Q,{$w:`48%`})]})]}):null]})]})}function Uc({profile:e,active:t,durationMs:n}){let r=Bc(e.ticketReply,t,Math.max(1200,n*.75));return(0,P.jsxs)(qs,{children:[(0,P.jsxs)(Js,{children:[(0,P.jsxs)(Ys,{children:[(0,P.jsx)(ie,{"aria-hidden":`true`}),`First ticket`]}),(0,P.jsxs)(Xs,{children:[(0,P.jsx)(Zs,{"aria-hidden":`true`}),`Customizing`]})]}),(0,P.jsx)(Qs,{children:(0,P.jsxs)(lc,{children:[(0,P.jsxs)(uc,{children:[(0,P.jsx)(dc,{children:e.ticketSubject}),(0,P.jsx)(fc,{children:e.ticketFrom})]}),(0,P.jsxs)(pc,{children:[(0,P.jsxs)(mc,{children:[(0,P.jsx)(Ue,{"aria-hidden":`true`}),`Suggested reply`]}),r?(0,P.jsxs)(nc,{children:[r,r.length<e.ticketReply.length?(0,P.jsx)(rc,{"aria-hidden":`true`}):null]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Q,{$w:`100%`}),(0,P.jsx)(Q,{$w:`88%`}),(0,P.jsx)(Q,{$w:`64%`})]})]})]})})]})}function Wc({profile:e,active:t,durationMs:n}){let[r,i]=(0,N.useState)(0),a=e.intents;return(0,N.useEffect)(()=>{if(!t){i(0);return}let e=a.map((e,t)=>setTimeout(()=>i(t+1),Math.round((t+1)/a.length*n*.85)));return()=>e.forEach(clearTimeout)},[t,n,a]),(0,P.jsxs)(qs,{children:[(0,P.jsxs)(Js,{children:[(0,P.jsxs)(Ys,{children:[(0,P.jsx)(Ve,{"aria-hidden":`true`}),`AI agent`]}),(0,P.jsxs)(Xs,{children:[(0,P.jsx)(Zs,{"aria-hidden":`true`}),`Configuring`]})]}),(0,P.jsxs)(Qs,{children:[(0,P.jsxs)(hc,{children:[(0,P.jsx)(gc,{"aria-hidden":`true`,children:(0,P.jsx)(Ve,{})}),(0,P.jsxs)(_c,{children:[(0,P.jsx)(sc,{children:e.agentName}),(0,P.jsx)(cc,{children:`Friendly · ready to help`})]})]}),(0,P.jsx)(vc,{children:a.map((e,t)=>{let n=t<r;return(0,P.jsxs)(yc,{$on:n,$visible:!0,children:[(0,P.jsx)(bc,{$on:n,"aria-hidden":`true`,children:n?(0,P.jsx)(De,{}):null}),e]},e)})})]})]})}var Gc=[{title:`Turning your site into an overview`,body:`We draft a welcome article from your pages.`},{title:`Growing your knowledge base`,body:`Policies, hours, and how-tos become draft articles.`},{title:`A first ticket that sounds like you`,body:`Sample replies use your product language.`},{title:`An AI agent for your customers`,body:`Intents start from what we found on your site.`}];function Kc(e){return[{key:`overview`,title:`Overview article`,detail:`Welcome page drafted`},{key:`articles`,title:`${e.articles.length} knowledge articles`,detail:`Policies and how-tos drafted`},{key:`ticket`,title:`First ticket`,detail:`Sample conversation customized`},{key:`agent`,title:`AI agent`,detail:`Intents configured from your content`}]}function qc({items:e,showRecap:t}){if(!e.length)return null;let n=t?e:[e[e.length-1]];return(0,P.jsxs)(kc,{"aria-label":t?`Everything ready for you`:`Latest item ready`,children:[(0,P.jsxs)(Ac,{children:[(0,P.jsx)(jc,{children:(0,P.jsx)(Mc,{children:t?`Ready for you`:`Just ready`})}),e.length>1?(0,P.jsx)(Nc,{"aria-label":`${e.length} ready`,children:e.length},e.length):null]}),(0,P.jsx)(Pc,{children:n.map((e,t)=>(0,P.jsxs)(Fc,{$delay:t*70,children:[(0,P.jsx)(Ic,{"aria-hidden":`true`,children:(0,P.jsx)(De,{})}),(0,P.jsxs)(Lc,{children:[(0,P.jsx)(Rc,{children:e.title}),(0,P.jsx)(zc,{children:e.detail})]})]},e.key))})]})}function Jc({profile:e,activeIndex:t}){let n=Gc[Math.max(0,t)]||Gc[0],r=e.brand.trim().charAt(0).toUpperCase()||`Z`;return(0,P.jsxs)(Sc,{children:[(0,P.jsx)(Cc,{children:n.title}),(0,P.jsx)(wc,{children:n.body}),(0,P.jsxs)(Tc,{children:[(0,P.jsx)(Ec,{"aria-hidden":`true`,children:r}),(0,P.jsx)(Dc,{children:(0,P.jsx)(Oc,{children:e.brand})})]})]},t)}function Yc({activeIndex:e=-1,statuses:t=[],durationMs:n=3e3,websiteUrl:r=`joescoffee.com`}){let i=(0,N.useMemo)(()=>Ps(r),[r]),a=(0,N.useMemo)(()=>Kc(i),[i]),o=e>=0?t[e]:`hidden`,s=o===`done`,c=a.filter((n,r)=>t[r]===`done`&&r<Math.max(e,0)),l=e===3,u=l?a.filter((e,n)=>n<3?t[n]===`done`:t[3]===`done`):c,d=null;return e===0&&(d=(0,P.jsx)(Vc,{profile:i,active:o===`loading`||s,durationMs:n})),e===1&&(d=(0,P.jsx)(Hc,{profile:i,active:o===`loading`||s,durationMs:n})),e===2&&(d=(0,P.jsx)(Uc,{profile:i,active:o===`loading`||s,durationMs:n})),e===3&&(d=(0,P.jsx)(Wc,{profile:i,active:o===`loading`||s,durationMs:n})),(0,P.jsx)(Is,{$done:s,"aria-label":`Work being created for ${i.brand}`,children:(0,P.jsxs)(Ls,{children:[d||(0,P.jsx)(`div`,{}),(0,P.jsxs)(xc,{children:[l?null:(0,P.jsx)(Jc,{profile:i,activeIndex:Math.max(0,e)}),(0,P.jsx)(qc,{items:u,showRecap:l})]})]})})}var Xc=c,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Zc=[{label:`Finding the best content to create an overview article`,short:`Overview`,visual:`overview`},{label:`Generating additional knowledge center articles`,short:`Knowledge`,visual:`articles`},{label:`Customizing your first ticket experience`,short:`Ticket`,visual:`ticket`},{label:`Configuring your first AI agent`,short:`AI agent`,visual:`agent`}],Qc={normal:{initialDelay:300,revealStagger:3600,spin:3200,hold:800},reduced:{initialDelay:20,revealStagger:70,spin:90,hold:150}},$c=o`
  from { opacity: 0; }
  to { opacity: 1; }
`,el=o`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,tl=e.div`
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
  animation: ${$c} 0.24s ease-out both;

  /* Phone: sit the sheet near the bottom so the actions are in thumb reach,
     with a 5% gap above the screen edge (or the home indicator, if taller). */
  @media (max-width: 860px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,nl=e.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Xc.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${el} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,rl=e.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,il=e.div`
  display: flex;
  flex-shrink: 0;
  padding: 28px 40px 0;

  @media (max-width: 480px) {
    padding: 20px 20px 0;
  }
`,al=e.div`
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
`,ol=e.span`
  display: inline-flex;
  color: ${$.logoFg};

  svg {
    width: 45px;
    height: 45px;
  }
`,sl=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,cl=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,ll=e.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,ul=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,dl=e.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,fl=e.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${Xc.white};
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
`,pl=e.button`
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
`,ml=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,hl=e.button`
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
`,gl=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${Xc.white};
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
`,_l=e.div`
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
`,vl=e.div`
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
`,yl=e(vl)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,bl=e.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,xl=e.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 960px;
  min-height: 560px;
  max-height: min(780px, calc(100dvh - 40px));
  box-sizing: border-box;
  background: ${Xc.white};
  border-radius: 16px;
  box-shadow: 0 24px 40px rgba(10, 13, 14, 0.18);
  overflow: hidden;
  animation: ${({$exiting:e})=>e?`none`:r`${el} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both`};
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
`,Sl=e.header`
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px 10px;
  border-bottom: 1px solid ${$.footerBorder};
  background: ${Xc.white};
`,Cl=e.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
`,wl=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Tl=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${$.titleFg};
`,El=e.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`,Dl=e.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: #eef5fb;
  color: ${$.linkFg};
  font-size: 12px;
  font-weight: 600;
`,Ol=e.span`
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
`,kl=e.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
`,Al=e.div`
  flex-shrink: 0;
  display: flex;
  gap: 5px;
  padding: 0 20px 12px;
`,jl=e.span`
  flex: 1;
  height: 3px;
  border-radius: 99px;
  background: ${({$state:e})=>e===`done`||e===`loading`?$.successFg:`#e8eaec`};
  opacity: ${({$state:e})=>e===`loading`?.55:1};
  transition: background-color 280ms ease, opacity 280ms ease;
`;function Ml({onComplete:e,websiteUrl:t}){let n=Zc,r=(0,N.useMemo)(()=>Ps(t),[t]),[i,a]=(0,N.useState)(()=>n.map(()=>`hidden`)),[o,s]=(0,N.useState)(!1),c=(0,N.useRef)(e);(0,N.useEffect)(()=>{c.current=e}),(0,N.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:t,revealStagger:r,spin:i,hold:o}=e?Qc.reduced:Qc.normal;a(n.map(()=>`hidden`));let l=[];n.forEach((e,n)=>{let o=t+n*r;l.push(setTimeout(()=>{a(e=>{let t=[...e];return t[n]=`loading`,t})},o)),l.push(setTimeout(()=>{a(e=>{let t=[...e];return t[n]=`done`,t})},o+i))});let u=t+(n.length-1)*r+i,d=e?0:o;return l.push(setTimeout(()=>{s(!0)},u)),l.push(setTimeout(()=>{c.current?.()},u+d)),()=>l.forEach(clearTimeout)},[]);let l=i.reduce((e,t,n)=>t===`hidden`?e:n,-1),u=Math.max(1,l+1);return(0,P.jsxs)(xl,{role:`dialog`,"aria-labelledby":`trial-loading-title`,"aria-busy":`true`,$exiting:o,children:[(0,P.jsxs)(Sl,{children:[(0,P.jsxs)(Cl,{children:[(0,P.jsx)(ol,{"aria-hidden":`true`,children:(0,P.jsx)(Be,{})}),(0,P.jsxs)(wl,{children:[(0,P.jsxs)(Tl,{id:`trial-loading-title`,children:[`Building a trial for `,r.brand]}),(0,P.jsx)(El,{children:(0,P.jsx)(Dl,{children:r.host})})]})]}),(0,P.jsxs)(Ol,{"aria-label":`Step ${u} of ${n.length}`,children:[u,` of `,n.length]})]}),(0,P.jsx)(Al,{"aria-hidden":`true`,children:n.map((e,t)=>(0,P.jsx)(jl,{$state:i[t]},e.short))}),(0,P.jsx)(kl,{children:(0,P.jsx)(Yc,{activeIndex:l,statuses:i,durationMs:Qc.normal.spin,websiteUrl:t})})]})}function Nl({onComplete:e,onSkip:t}){let[n,r]=(0,N.useState)(`joescoffee.com`),[i,a]=(0,N.useState)(`welcome`),o=()=>{n.trim()&&a(`loading`)};return i===`loading`?(0,Ge.createPortal)((0,P.jsx)(tl,{children:(0,P.jsx)(Ml,{onComplete:e,websiteUrl:n})}),document.body):(0,Ge.createPortal)((0,P.jsx)(tl,{children:(0,P.jsxs)(nl,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,P.jsxs)(rl,{children:[(0,P.jsx)(il,{children:(0,P.jsx)(ol,{"aria-hidden":`true`,children:(0,P.jsx)(Be,{})})}),(0,P.jsxs)(al,{children:[(0,P.jsxs)(sl,{children:[(0,P.jsx)(cl,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,P.jsx)(yl,{children:(0,P.jsx)(bl,{src:Oe,alt:`Two people smiling while looking at a phone together`})}),(0,P.jsx)(ll,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,P.jsxs)(ul,{children:[(0,P.jsx)(dl,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,P.jsx)(fl,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),o())},autoFocus:!0}),(0,P.jsx)(pl,{type:`button`,children:`Add content manually`})]})]}),(0,P.jsxs)(ml,{children:[(0,P.jsx)(hl,{type:`button`,onClick:t,children:`Skip`}),(0,P.jsx)(gl,{type:`button`,onClick:o,children:`Next`})]})]}),(0,P.jsx)(_l,{children:(0,P.jsx)(vl,{children:(0,P.jsx)(bl,{src:Oe,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Pl={...i,borderRadii:{...i.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Fl(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Il=l`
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
`,Ll=e.a`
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
`,Rl=e.div`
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
`,zl=e.header`
  flex-shrink: 0;
  max-width: 100%;
`,Bl=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,Vl=e.nav`
  display: flex;
  flex-shrink: 0;
`,Hl=e.main`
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
`;function Ul(){let e=new URLSearchParams(window.location.search).get(`modal`),[t,n]=(0,N.useState)(0),[r,i]=(0,N.useState)(`admin-center`),[a,o]=(0,N.useState)(!1),[s,c]=ke(e===`ask-agent`?`launchpad`:`welcome`),[l,u]=(0,N.useState)(0),[d,p]=(0,N.useState)(!1),[m,h]=(0,N.useState)(0),[g,_]=(0,N.useState)(null),[v,y]=(0,N.useState)(!0),[b,x]=(0,N.useState)(!1),S=(0,N.useRef)(null),C=(0,N.useRef)(null),w=e=>{i(e),n(0),o(!1)},T=()=>{p(!1),c(`launchpad`),u(e=>e+1)},ee=()=>{c(`launchpad`),p(!0)},E=()=>{p(!1)},D=()=>{h(e=>e+1),y(!1),x(!0)};(0,N.useLayoutEffect)(()=>{if(!b)return;x(!1);let e=S.current,t=C.current;if(!e||!t||Fl()){p(!1),y(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();_({source:n,target:r}),p(!1)},[b]);let te=(0,N.useCallback)(()=>{_(null),y(!0)},[]);return(0,P.jsxs)(f,{theme:Pl,children:[(0,P.jsx)(Il,{}),(0,P.jsxs)(Rl,{children:[(0,P.jsx)(Ll,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,P.jsx)(zl,{children:(0,P.jsx)(be,{currentProduct:r,onProductChange:w})}),(0,P.jsxs)(Bl,{children:[(0,P.jsxs)(Vl,{"aria-label":`Admin Center`,children:[(0,P.jsx)(ce,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,P.jsx)(we,{}),r===`ai-agents`&&a&&(0,P.jsx)(me,{})]}),(0,P.jsx)(Hl,{id:`launchpad-main`,tabIndex:-1,children:(()=>{switch(s){case`welcome`:return(0,P.jsx)(Nl,{onComplete:ee,onSkip:T},l);case`post-trial`:return(0,P.jsx)(As,{},l);default:return(0,P.jsx)(Zo,{dropInKey:m,topSectionReady:v,firstSlotRef:C,welcomeActive:d,initialModal:e},l)}})()})]}),d&&(0,P.jsx)(_i,{onClose:E,onComplete:D,cardRef:S,doneCard:Xo,doneWidth:732}),g&&(0,P.jsx)(Ce,{source:g.source,target:g.target,onDone:te,children:(0,P.jsx)(Xo,{})})]})]})}(0,We.createRoot)(document.getElementById(`root`)).render((0,P.jsxs)(N.StrictMode,{children:[(0,P.jsx)(Ul,{}),(0,P.jsx)(d,{})]}));