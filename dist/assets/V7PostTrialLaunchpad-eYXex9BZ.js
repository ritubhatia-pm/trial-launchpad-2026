import{A as e,C as t,D as n,O as r,S as i,a,w as o,x as s,y as c}from"./StyledButton-DxG7bmeN.js";import{$ as l,A as u,B as d,C as f,D as p,E as m,F as h,G as g,H as _,I as v,L as y,M as b,N as x,O as S,P as C,R as w,S as T,T as ee,U as E,V as D,W as O,Z as k,a as te,c as ne,ct as A,d as re,et as ie,f as j,j as M,k as ae,l as oe,lt as se,nt as N,o as ce,r as le,s as ue,st as P,tt as de,u as fe,ut as pe,w as me,z as F}from"./LaunchpadMainContent-8KxoMv6N.js";import{a as he,i as ge,n as _e,o as ve,r as ye,s as be,t as xe}from"./v2-launchpad-illustration-BCBFY068.js";import{t as Se}from"./v5-idle-visual-DkYGowGR.js";import{n as Ce,t as we}from"./v6-ai-glow-open-BvWGDslq.js";import{t as Te}from"./zendesk-stroke-DtQ_myAs.js";var I=e(r(),1),Ee=e(n(),1),L=a(),R=c,z={purpleBg:`#eee7f3`,cardBorder:`#d8dcde`,subtleBorder:`#eae9e8`,headerBg:`#f7f7f7`,azureBg:`#d9ecfc`,greyIconBg:`#e9ebed`,titleFg:`#2f3941`,bodyFg:`#68737d`,primaryFg:`#406cc4`,emphasisFg:`#2f3130`,buttonBorder:`#999b97`,dangerFg:`#c63f46`,successBg:`#4b7d04`,accentEmphasis:`#8d59b1`,successGreen:`#038153`,statusFg:`#293239`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},De=s`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Oe=s`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,ke=s`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ae=s`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(14px) scale(0.94);
  }
`,je=s`
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Me=o.div`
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
          ${Oe} 0.24s ease-in both
        `:n?`none`:r?t`
              ${De} 0.7s ease-out both
            `:t`
              ${De} 0.24s ease-out both
            `};

  @media (max-width: 768px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ne=o.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${R.white};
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
          ${Ae} 0.24s cubic-bezier(0.4, 0, 1, 1) both
        `:n?t`
            ${je} 0.85s cubic-bezier(0.22, 1, 0.36, 1) both
          `:t`
            ${ke} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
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
`,B=o.button`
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
  color: ${R.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,Pe=240;function V({width:e,onClose:t,onComplete:n,children:r,labelledBy:i,instantOverlay:a=!1,slowEnter:o=!1,fill:s=!1}){let[c,l]=(0,I.useState)(!1),u=e=>{let r=e===`complete`;l(e=>e||(window.setTimeout(()=>{t?.(),r&&n?.()},Pe),!0))};return(0,I.useEffect)(()=>{let e=e=>{e.key===`Escape`&&u()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Ee.createPortal)((0,L.jsx)(Me,{$closing:c,$instant:a,$slowEnter:o,onMouseDown:u,children:(0,L.jsx)(Ne,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,$width:e,$closing:c,$slowEnter:o,$fill:s,onMouseDown:e=>e.stopPropagation(),children:typeof r==`function`?r(u):r})}),document.body)}var H=o.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${z.titleFg};
`,U=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,Fe=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: ${z.headerBg};
  border-bottom: 1px solid ${z.cardBorder};
`,Ie=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e||32}px;
  height: ${({$size:e})=>e||32}px;
  border-radius: 8px;
  background: ${({$bg:e})=>e||z.azureBg};
  color: ${R.grey[800]};

  svg {
    width: ${({$icon:e})=>e||16}px;
    height: ${({$icon:e})=>e||16}px;
  }
`,Le=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,W=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: 1px solid ${({$borderColor:e})=>e||z.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${({$color:e})=>e||z.emphasisFg};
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
`,Re=o.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${z.primaryFg};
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
`,G=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: ${({$singleRow:e})=>e?`nowrap`:`wrap`};
  gap: ${({$singleRow:e})=>e?`8px`:`12px`};
  padding: 20px;
  background: ${R.white};
  border-top: 1px solid ${z.subtleBorder};
  flex-shrink: 0;

  @media (max-width: 640px) {
    ${({$singleRow:e})=>e&&t`
        padding: 12px 16px;
        gap: 8px;
      `}
  }
`,ze=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${z.emphasisFg};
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
`,Be=o.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  min-width: 0;
`,Ve=o.span`
  @media (max-width: 640px) {
    display: none;
  }
`,He=o.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`,Ue=o.button`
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
`,We=o(Ue)`
  border: none;
  background: transparent;
  color: ${z.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ge=o(Ue)`
  border: none;
  background: ${z.emphasisFg};
  color: ${R.white};

  &:hover {
    opacity: 0.9;
  }
`;o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${z.purpleBg};
  overflow-y: auto;
`,o.div`
  display: flex;
  flex-direction: column;
  background: ${R.white};
  border: 1px solid ${z.cardBorder};
  border-radius: 16px;
  min-height: ${({$minHeight:e})=>e?`${e}px`:`auto`};
  overflow: hidden;
`,o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;var Ke=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${R.grey[900]};
`,qe=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Je=o.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid ${z.cardBorder};
  border-radius: 4px;
  background: ${R.white};
`,Ye=o.span`
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,Xe=o(y)`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${z.successGreen};
`,Ze=o.button`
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
  color: ${R.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,Qe=o.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${z.primaryFg};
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
`,$e=[`heyricochet.com/policies/refund-policy`,`heyricochet.com/pages/shipping`,`heyricochet.com/pages/faq`];function et(){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Ke,{children:`Start URLs`}),$e.map((e,t)=>(0,L.jsxs)(qe,{children:[(0,L.jsxs)(Je,{children:[(0,L.jsx)(Ye,{children:e}),(0,L.jsx)(Xe,{"aria-label":`Valid`})]}),(0,L.jsx)(Ze,{type:`button`,"aria-label":`Remove URL`,children:(0,L.jsx)(F,{})})]},t)),(0,L.jsxs)(Qe,{type:`button`,children:[(0,L.jsx)(w,{}),`Add URL`]})]})}var tt=o.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`,nt=o.div`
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
`,rt=o.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${z.purpleBg};

  @media (max-width: 520px) {
    padding: 24px;
  }
`,it=o.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${z.accentEmphasis};
  color: ${R.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`,at=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,ot=o.button`
  display: flex;
  align-items: center;
  gap: ${({$compactGap:e})=>e?`8px`:`12px`};
  width: 100%;
  max-width: ${({$wide:e})=>e?`none`:`370px`};
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${z.primaryFg}`:`1px solid ${z.subtleBorder}`};
  border-radius: ${({$selected:e,$accordion:t})=>e&&t?`8px 8px 0 0`:`8px`};
  border-bottom-width: ${({$selected:e,$accordion:t})=>e&&t?`0`:void 0};
  background: ${R.white};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: 0 1px 3px rgba(10, 13, 14, 0.1);
  }
`,st=o.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 8px;
  color: ${z.bodyFg};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});
  transition: transform 0.16s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,ct=o.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 32px 8px;

  @media (max-width: 520px) {
    padding: 24px 20px 8px;
  }
`,lt=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`,ut=o.div`
  display: flex;
  flex-direction: column;
`,dt=o.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border: 2px solid ${z.primaryFg};
  border-top: 1px solid ${z.subtleBorder};
  border-radius: 0 0 8px 8px;
  background: ${R.white};
  overflow: hidden;
`,ft=o.div`
  box-sizing: border-box;
  max-height: ${({$height:e})=>e?`none`:`220px`};
  height: ${({$height:e})=>e?`${e}px`:`auto`};
  overflow-y: auto;
  padding: 20px 24px;

  @media (max-width: 520px) {
    padding: 16px 20px;
  }
`,pt=o.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
`,mt=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.emphasisFg};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ht=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,gt=o.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  ${({$published:e})=>e?`background: #038153;`:`background: transparent; border: 1.5px solid #949494;`}
`,_t=o.span`
  font-size: 12px;
  line-height: 16px;
  color: ${z.statusFg};
`,vt=o.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  background: ${R.white};
  border: 1px solid ${z.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,yt=o.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px;

  @media (max-width: 520px) {
    padding: 20px 24px;
  }
`,bt=o.p`
  margin: 0 0 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$dark:e})=>e?z.titleFg:z.bodyFg};
`;o.div`
  height: 20px;
`;var xt=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${z.headerBg};
  border-top: 1px solid ${z.subtleBorder};
`,St=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Ct=o.button`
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
`,wt=o(Ct)`
  border: 1px solid ${z.dangerFg};
  background: transparent;
  color: ${z.dangerFg};

  &:hover {
    background: rgba(198, 63, 70, 0.06);
  }
`,Tt=o(Ct)`
  border: none;
  background: transparent;
  color: ${z.primaryFg};

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`,Et=o(Ct)`
  border: none;
  background: ${z.successBg};
  color: ${R.white};

  &:hover {
    opacity: 0.9;
  }
`,Dt=o.input`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid ${z.inputFocusBorder};
  border-radius: 8px;
  background: ${R.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,Ot=o.textarea`
  width: 100%;
  min-height: 320px;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid ${z.inputFocusBorder};
  border-radius: 8px;
  background: ${R.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 115, 183, 0.25);
  }
`,kt=s`
  from {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`,At=s`
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 28px);
  }
`,jt=o.div`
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
  border: 1px solid ${z.cardBorder};
  border-radius: 16px;
  background: ${R.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?t`
          ${At} 0.22s ease-in both
        `:t`
          ${kt} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Mt=o.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({$published:e})=>e?z.successBg:R.grey[700]};

  svg {
    width: 20px;
    height: 20px;
  }
`,Nt=o.p`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({$published:e})=>e?z.successBg:z.emphasisFg};
`,Pt=o.button`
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
  color: ${R.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,Ft=3200,It=220;function Lt({variant:e,onDismiss:t,removedLabel:n=`Article deleted`}){let[r,i]=(0,I.useState)(!1),a=e===`published`;return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>i(!0),Ft);return()=>window.clearTimeout(e)},[]),(0,I.useEffect)(()=>{if(!r)return;let e=window.setTimeout(t,It);return()=>window.clearTimeout(e)},[r,t]),(0,L.jsxs)(jt,{$closing:r,role:`status`,"aria-live":`polite`,children:[(0,L.jsx)(Mt,{$published:a,children:a?(0,L.jsx)(v,{}):(0,L.jsx)(h,{})}),(0,L.jsx)(Nt,{$published:a,children:a?`Article published`:n}),(0,L.jsx)(Pt,{type:`button`,"aria-label":`Dismiss`,onClick:()=>i(!0),children:(0,L.jsx)(F,{})})]})}var Rt=`Office location and availability

Hey Ricochet is based in Buda, Texas and offers in-person support during set office hours. You're welcome to stop by during the times below, or schedule a Friday appointment for a dedicated visit.

Office hours
• Tuesdays: 10:30 am – 12:30 pm
• Thursdays: 9:30 am – 12:30 pm
• Fridays: By appointment (please book in advance through the company's contact options)

Tips for visiting
• For Friday visits, schedule ahead using the available contact channels.
• If you're making a special trip, consider reaching out through the contact options first to confirm availability.
• For business or bulk inquiries, you can also use the wholesale option to connect with the team.`,zt=s`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Bt=s`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Vt=o.div`
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  flex-direction: column;
  animation: ${({$direction:e})=>e===`prev`?t`
          ${Bt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `:t`
          ${zt} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ht=o.div`
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  padding: 40px;
  font-size: 14px;
  line-height: 20px;
  color: ${z.bodyFg};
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
• Email: within one business day`,published:!0}],Wt={id:`crawler-1`,type:`crawler`,title:`AI agent crawler`,published:!1};function Gt(e,t,n=Ut){let r=n.map(e=>({...e,type:`article`}));return e?[t===`knowledge`?{...Wt,published:!0}:{...Wt},...r]:r}function Kt(e,t){return t===`knowledge`?`a1`:e?Wt.id:`a1`}function qt(e,t){return e.type===`crawler`&&t===`knowledge`?`Crawl completed`:e.published?`Published`:`Draft`}function Jt(e,t){return e.type===`crawler`&&t===`knowledge`||e.published}function Yt({onClose:e,onResolved:t,includeCrawlerFirst:n=!1,variant:r=`articles`,articles:i}){let a=(0,I.useRef)(Gt(n,r,i||Ut)),[o,s]=(0,I.useState)(a.current),[c,l]=(0,I.useState)(Kt(n,r)),[u,f]=(0,I.useState)(`next`),[p,m]=(0,I.useState)(null),[h,g]=(0,I.useState)(!1),[_,v]=(0,I.useState)(null),[y,b]=(0,I.useState)(0),x=(0,I.useRef)(null),S=(0,I.useRef)(null),C=(0,I.useRef)(null),w=(0,I.useCallback)(()=>m(null),[]),T=(0,I.useRef)(!1),ee=(0,I.useRef)(null),E=(0,I.useRef)(null);(0,I.useEffect)(()=>{if(T.current||!(o.length===0||o.every(e=>e.published)))return;T.current=!0,ee.current={published:o.filter(e=>e.published).length,deleted:a.current.length-o.length};let e=window.setTimeout(()=>E.current?.(`complete`),900);return()=>window.clearTimeout(e)},[o]);let D=o.findIndex(e=>e.id===c),O=o[D]||o[0],te=e=>{let t=o.findIndex(t=>t.id===e);t===-1||e===c||(f(t>D?`next`:`prev`),g(!1),l(e))},ne=e=>s(t=>t.map(t=>t.id===c?{...t,...e}:t)),A=()=>{s(e=>e.map(e=>e.id===c?{...e,published:!0}:e)),m(`published`);let e=[...o.slice(D+1),...o.slice(0,D)].find(e=>e.id!==c&&!e.published);if(e){let t=o.findIndex(t=>t.id===e.id);f(t>D?`next`:`prev`),g(!1),l(e.id)}},re=()=>{if(O?.type===`crawler`)return;m(`deleted`),g(!1);let e=o[D+1]||o[D-1]||null;f(o[D+1]?`next`:`prev`),s(e=>e.filter(e=>e.id!==c)),e&&l(e.id)},j=r===`knowledge`;(0,I.useEffect)(()=>{if(!j)return;let e=x.current;if(!e)return;let t=e.clientHeight,n=new ResizeObserver(()=>{let n=e.clientHeight;Math.abs(n-t)<1||(t=n,b(e=>e+1))});return n.observe(e),()=>n.disconnect()},[j]),(0,I.useLayoutEffect)(()=>{if(!j)return;let e=x.current;if(!e)return;let t=[...e.querySelectorAll(`[data-accordion-item]`)],n=t.findIndex(e=>e.dataset.articleId===c),r=t[n],i=r?.querySelector(`[data-article-body]`);if(!r||!i||n<0)return;let a=n>0?t[n-1]:null,o=n<t.length-1?t[n+1]:null,s=e.querySelector(`[data-accordion-list]`),l=s&&parseFloat(getComputedStyle(s).rowGap)||0,u=e.closest(`[role="dialog"]`)?.querySelector(`[aria-label="Close"]`),d=e.getBoundingClientRect().top,f=u?Math.max(16,Math.round(u.getBoundingClientRect().bottom-d+8)):16,p=r.getBoundingClientRect().height-i.getBoundingClientRect().height,m=a?a.getBoundingClientRect().height:0,h=o?o.getBoundingClientRect().height:0,g;if(a){let t=l+(o?l:0);g=e.clientHeight-f-16-m-h-t-p}else{let t=r.getBoundingClientRect().top-d+e.scrollTop,n=o?l:0;g=e.clientHeight-16-t-h-n-p}let _=Math.max(120,Math.round(g));i.style.height=`${_}px`,i.style.maxHeight=`none`,v(e=>e===_?e:_);let y=S.current!==null&&S.current!==c;y&&(C.current=null),S.current=c;let b=0;if(a){let t=a.getBoundingClientRect().top-e.getBoundingClientRect().top;b=Math.max(0,Math.round(e.scrollTop+t-f))}if(Math.abs(e.scrollTop-b)<2||!y&&C.current===b)return;C.current=b;let w=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:b,behavior:y&&!w?`smooth`:`auto`})},[j,c,y]);let M=j?d:ie,ae=j?o.filter(e=>e.type!==`crawler`):o,oe=(e,{accordion:t=!1}={})=>(0,L.jsxs)(ot,{type:`button`,$selected:e.id===c,$compactGap:j,$wide:t,$accordion:t,"aria-expanded":t?e.id===c:void 0,onClick:()=>te(e.id),children:[(0,L.jsx)(Ie,{$bg:e.type===`crawler`?z.azureBg:z.greyIconBg,children:e.type===`crawler`?(0,L.jsx)(de,{}):(0,L.jsx)(M,{})}),(0,L.jsxs)(pt,{children:[(0,L.jsx)(mt,{children:e.title}),(0,L.jsxs)(ht,{children:[(0,L.jsx)(gt,{$published:Jt(e,r)}),(0,L.jsx)(_t,{children:qt(e,r)})]})]}),t&&(0,L.jsx)(st,{$open:e.id===c,"aria-hidden":`true`,children:(0,L.jsx)(N,{})})]},e.id);return(0,L.jsx)(V,{width:j?640:1024,fill:j,onClose:e,onComplete:()=>t?.(ee.current),labelledBy:`review-articles-title`,children:e=>(E.current=e,(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),j?(0,L.jsxs)(ct,{ref:x,children:[(0,L.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingRight:28},children:[(0,L.jsx)(H,{id:`review-articles-title`,children:`Review knowledge`}),(0,L.jsx)(U,{children:`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`})]}),(0,L.jsx)(lt,{"data-accordion-list":!0,children:ae.map(e=>{let t=e.id===c;return(0,L.jsxs)(ut,{"data-accordion-item":!0,"data-article-id":e.id,children:[oe(e,{accordion:!0}),t&&(0,L.jsxs)(dt,{children:[(0,L.jsx)(ft,{"data-article-body":!0,$height:_,children:e.type===`crawler`?(0,L.jsx)(et,{}):(0,L.jsx)(bt,{style:{whiteSpace:`pre-wrap`},children:e.body})}),(0,L.jsxs)(xt,{children:[(0,L.jsx)(wt,{type:`button`,onClick:re,children:`Archive`}),(0,L.jsx)(St,{children:(0,L.jsx)(Et,{type:`button`,onClick:A,children:`Publish`})})]}),p&&(0,L.jsx)(Lt,{variant:p,removedLabel:`Article archived`,onDismiss:w},`${p}-${c}`)]})]},e.id)})})]}):(0,L.jsxs)(tt,{children:[(0,L.jsxs)(nt,{children:[(0,L.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,L.jsx)(H,{id:`review-articles-title`,children:j?`Review knowledge`:`Review articles`}),(0,L.jsx)(U,{children:j?`Review the content AI generated from your website, and publish drafts to help your AI agent answer more.`:`We used AI and info from your website to get you started with articles.`})]}),(0,L.jsx)(at,{children:o.map(e=>oe(e))})]}),(0,L.jsxs)(rt,{children:[(0,L.jsx)(it,{children:O?.type===`crawler`?`Crawler content`:`Article content`}),(0,L.jsxs)(vt,{children:[O?(0,L.jsx)(Vt,{$direction:u,children:O.type===`crawler`?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Fe,{children:[(0,L.jsx)(Ie,{$bg:z.azureBg,$size:40,$icon:16,children:(0,L.jsx)(de,{})}),(0,L.jsx)(Le,{children:O.title})]}),(0,L.jsx)(yt,{children:(0,L.jsx)(et,{})}),(0,L.jsx)(xt,{children:(0,L.jsx)(St,{style:{marginLeft:`auto`},children:(0,L.jsx)(Et,{type:`button`,onClick:A,children:`Done`})})})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Fe,{children:[(0,L.jsx)(Ie,{$bg:z.azureBg,$size:40,$icon:16,children:(0,L.jsx)(M,{})}),!j&&h?(0,L.jsx)(Dt,{"aria-label":`Article title`,value:O.title,onChange:e=>ne({title:e.target.value})}):(0,L.jsx)(Le,{children:O.title})]}),(0,L.jsx)(yt,{children:!j&&h?(0,L.jsx)(Ot,{"aria-label":`Article body`,value:O.body,onChange:e=>ne({body:e.target.value})}):(0,L.jsx)(bt,{style:{whiteSpace:`pre-wrap`},children:O.body})}),(0,L.jsxs)(xt,{children:[(0,L.jsx)(wt,{type:`button`,onClick:re,children:j?`Archive`:`Delete`}),(0,L.jsxs)(St,{children:[!j&&(0,L.jsx)(Tt,{type:`button`,onClick:()=>g(e=>!e),children:h?`Done`:`Edit`}),(0,L.jsx)(Et,{type:`button`,onClick:A,children:`Publish`})]})]})]})},c):(0,L.jsx)(Ht,{children:`All articles reviewed.`}),p&&(0,L.jsx)(Lt,{variant:p,removedLabel:j?`Article archived`:`Article deleted`,onDismiss:w},`${p}-${c}`)]})]})]}),(0,L.jsx)(G,{$singleRow:j,children:j?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(ze,{type:`button`,onClick:e,children:`Close`}),(0,L.jsxs)(Be,{children:[(0,L.jsxs)(Re,{href:`#`,onClick:e=>e.preventDefault(),children:[(0,L.jsx)(Ve,{children:`Edit in Knowledge admin`}),(0,L.jsx)(He,{children:`Edit`}),(0,L.jsx)(k,{})]}),(0,L.jsxs)(W,{type:`button`,onClick:e,children:[(0,L.jsx)(Ve,{children:`Test your AI agent again`}),(0,L.jsx)(He,{children:`Test AI agent`})]})]})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Re,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage in Knowledge admin`,(0,L.jsx)(k,{})]}),(0,L.jsx)(W,{type:`button`,onClick:e,children:`Close`})]})})]}))})}var Xt=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${z.blueBg};
  border-bottom: 1px solid ${z.cardBorder};

  @media (max-width: 520px) {
    padding: 20px;
  }
`,Zt=o.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  background: ${z.blueBg};
  min-height: 380px;
  overflow-y: auto;

  @media (max-width: 520px) {
    padding: 20px;
    min-height: 280px;
  }
`,Qt=s`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,$t=s`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,en=40,tn=320,nn=90,rn=o.div`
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
`,an=o.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${z.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${R.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,on=o.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,sn=o.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${z.agentLabelFg};
`,cn=o.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${R.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.agentBubbleFg};
`,ln=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,un=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${z.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${z.titleFg};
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
`,dn=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,fn=o.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 2px solid ${z.inputFocusBorder};
  border-radius: 30px;
  background: ${R.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.inputPlaceholderFg};
`,pn=o.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${z.emphasisFg};
  color: ${R.white};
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
Joe the Coffee Guy`,gn=o.span`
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
`,_n=o(dn)`
  align-items: flex-end;
`,vn=o.textarea`
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
  height: auto;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px solid ${z.inputFocusBorder};
  border-radius: 20px;
  background: ${R.white};
  color: ${z.agentBubbleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  resize: none;

  &:focus {
    outline: none;
  }
`;function yn(){return(0,L.jsxs)(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,children:[(0,L.jsx)(`circle`,{cx:`20`,cy:`20`,r:`20`,fill:`#f3d5c4`}),(0,L.jsx)(`circle`,{cx:`20`,cy:`16`,r:`7`,fill:`#e2b394`}),(0,L.jsx)(`path`,{d:`M8 36c2.2-7 7-10 12-10s9.8 3 12 10`,fill:`#c98462`}),(0,L.jsx)(`path`,{d:`M13 15c1.2-3 3.4-4.5 7-4.5 2.2 0 4 .6 5.4 1.8`,fill:`#3d2a22`}),(0,L.jsx)(`circle`,{cx:`17.2`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`}),(0,L.jsx)(`circle`,{cx:`22.6`,cy:`16.2`,r:`0.8`,fill:`#3d2a22`})]})}function bn({onClose:e,ticket:t}){let[n,r]=(0,I.useState)(t?.draft||hn),i=(0,I.useRef)(null);return(0,I.useLayoutEffect)(()=>{let e=i.current;e&&(e.style.height=`auto`,e.style.height=`${e.scrollHeight}px`)},[n]),(0,L.jsx)(V,{width:544,onClose:e,labelledBy:`example-ticket-title`,fill:!0,children:e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),(0,L.jsxs)(Xt,{children:[(0,L.jsx)(H,{id:`example-ticket-title`,children:`We created an example customized ticket`}),(0,L.jsx)(U,{children:`Respond like an agent with our copilot assist.`})]}),(0,L.jsxs)(Zt,{children:[(0,L.jsxs)(rn,{children:[(0,L.jsx)(gn,{children:(0,L.jsx)(yn,{})}),(0,L.jsxs)(on,{children:[(0,L.jsx)(sn,{children:t?.customer||`Customer Ticket`}),(0,L.jsx)(cn,{children:t?.message||(0,L.jsx)(L.Fragment,{children:`Hi, I ordered two bags of the house blend yesterday for our office (order #1842) and tracking still says it hasn't shipped. We're in Buda — could I pick it up instead?`})})]})]}),(0,L.jsxs)(_n,{children:[(0,L.jsx)(vn,{ref:i,"aria-label":`Copilot suggested reply`,spellCheck:!1,value:n,onChange:e=>r(e.target.value)}),(0,L.jsx)(pn,{type:`button`,children:`Send`})]})]}),(0,L.jsx)(G,{style:{justifyContent:`flex-end`},children:(0,L.jsx)(W,{type:`button`,onClick:e,children:`Done`})})]})})}function xn({onClose:e,profile:t}){let n=t?.suggestedQuestions?.length?t.suggestedQuestions:mn;return(0,L.jsx)(V,{width:544,onClose:e,labelledBy:`ask-agent-title`,children:e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),(0,L.jsxs)(Xt,{children:[(0,L.jsx)(H,{id:`ask-agent-title`,children:`Ask your AI agent questions`}),(0,L.jsx)(U,{children:`The more knowledge, the more it can answer.`})]}),(0,L.jsxs)(Zt,{children:[(0,L.jsxs)(rn,{children:[(0,L.jsx)(an,{"aria-hidden":`true`}),(0,L.jsxs)(on,{children:[(0,L.jsx)(sn,{children:t?.agentName||`AI agent`}),(0,L.jsx)(cn,{children:t?.agentGreeting||`Hi there. Got a question? I’m here to help.`})]})]}),(0,L.jsx)(ln,{children:n.map((e,t)=>(0,L.jsx)(un,{type:`button`,$index:t,children:e},e))}),(0,L.jsxs)(dn,{children:[(0,L.jsx)(fn,{children:`Ask AI agent a question`}),(0,L.jsx)(pn,{type:`button`,children:`Send`})]})]}),(0,L.jsxs)(G,{children:[(0,L.jsxs)(Re,{href:`#`,onClick:e=>e.preventDefault(),children:[`Manage AI agent`,(0,L.jsx)(k,{})]}),(0,L.jsx)(W,{type:`button`,onClick:e,children:`Done`})]})]})})}var Sn=o.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 40px 0;
`,Cn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,wn=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 32px;
`,Tn=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,En=o.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 20px;
  background: ${R.grey[100]};
  border-radius: 4px;
`,Dn=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,On=o.div`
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
`,kn=o.div`
  padding-left: 28px;
`;function An({onClose:e}){let[t,n]=(0,I.useState)(`gmail`),[r,i]=(0,I.useState)(!0);return(0,L.jsx)(V,{width:640,onClose:e,labelledBy:`connect-email-title`,children:e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),(0,L.jsxs)(Sn,{children:[(0,L.jsxs)(Cn,{children:[(0,L.jsx)(H,{id:`connect-email-title`,children:`Connect your support email to see what Zendesk is really like`}),(0,L.jsx)(U,{children:`This won’t disrupt your existing systems or workflows. And if you decide Zendesk isn’t for you, your data will be securely deleted.`})]}),(0,L.jsxs)(wn,{children:[(0,L.jsx)(Tn,{children:`Choose your support email provider`}),(0,L.jsxs)(En,{children:[(0,L.jsxs)(Dn,{children:[(0,L.jsx)(E,{children:(0,L.jsx)(D,{name:`email-provider`,checked:t===`gmail`,onChange:()=>n(`gmail`),children:(0,L.jsx)(O,{children:`Gmail`})})}),t===`gmail`&&(0,L.jsx)(kn,{children:(0,L.jsx)(E,{children:(0,L.jsx)(_,{checked:r,onChange:e=>i(e.target.checked),children:(0,L.jsx)(O,{children:`Create tickets from last 50 emails`})})})})]}),(0,L.jsx)(On,{children:(0,L.jsx)(`img`,{src:ee,alt:``})})]}),(0,L.jsxs)(En,{children:[(0,L.jsx)(Dn,{children:(0,L.jsx)(E,{children:(0,L.jsx)(D,{name:`email-provider`,checked:t===`exchange`,onChange:()=>n(`exchange`),children:(0,L.jsx)(O,{children:`Microsoft Exchange`})})})}),(0,L.jsx)(On,{children:(0,L.jsx)(`img`,{src:me,alt:``})})]}),(0,L.jsx)(En,{children:(0,L.jsx)(Dn,{children:(0,L.jsx)(E,{children:(0,L.jsxs)(D,{name:`email-provider`,checked:t===`other`,onChange:()=>n(`other`),children:[(0,L.jsx)(O,{children:`Another email`}),(0,L.jsx)(g,{children:`Other email providers connect in a different way. You’ll see those steps later.`})]})})})})]})]}),(0,L.jsxs)(G,{children:[(0,L.jsx)(We,{type:`button`,onClick:e,children:`Close`}),(0,L.jsx)(Ge,{type:`button`,onClick:e,children:`Next`})]})]})})}var jn=o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
`,Mn=o.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 166px;
  gap: 28px 16px;
  align-items: start;
  width: 100%;
  max-width: 516px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Nn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Pn=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Fn=o.input`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${R.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.titleFg};

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,In=o.select`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 6px 28px 6px 12px;
  border: 1px solid #d8dcde;
  border-radius: 4px;
  background: ${R.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2368737d' d='M4.5 6.5 8 10l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;

  &:focus {
    outline: 2px solid rgba(31, 115, 183, 0.4);
    outline-offset: 1px;
  }
`,Ln=o.button`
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
`,Rn=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`;function zn({onClose:e}){return(0,L.jsx)(V,{width:640,onClose:e,labelledBy:`invite-team-title`,children:e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),(0,L.jsxs)(jn,{children:[(0,L.jsxs)(Cn,{children:[(0,L.jsx)(H,{id:`invite-team-title`,children:`Invite people to join the AI experience`}),(0,L.jsx)(U,{children:`Your team works hand-in-hand with AI to deliver fast, accurate, and personal service to customers. Invite them now.`})]}),(0,L.jsxs)(Mn,{children:[(0,L.jsxs)(Nn,{children:[(0,L.jsx)(Rn,{children:`Send an email invite`}),(0,L.jsx)(Fn,{type:`email`,"aria-label":`Send an email invite`})]}),(0,L.jsxs)(Nn,{children:[(0,L.jsxs)(Pn,{children:[(0,L.jsx)(Rn,{children:`Give them a role`}),(0,L.jsx)(h,{"aria-hidden":`true`,width:16,height:16})]}),(0,L.jsxs)(In,{defaultValue:`admin`,"aria-label":`Give them a role`,children:[(0,L.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,L.jsx)(`option`,{value:`agent`,children:`Agent`})]})]}),(0,L.jsx)(Ln,{type:`button`,children:`+ Add`})]})]}),(0,L.jsxs)(G,{children:[(0,L.jsx)(We,{type:`button`,onClick:e,children:`Close`}),(0,L.jsx)(Ge,{type:`button`,onClick:e,children:`Invite`})]})]})})}var Bn={primary:`#191919`,desc:`#797979`},Vn=o.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  overflow-y: auto;

  @media (max-width: 520px) {
    gap: 24px;
    padding: 24px;
  }
`,Hn=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 32px;
`,Un=o.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${z.titleFg};
`,Wn=o.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 24px;
  width: 100%;
`,Gn=o.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 264px;
  padding: 20px;
  border: 1px solid ${z.cardBorder};
  border-radius: 8px;
  background: ${R.white};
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
`,Kn=o.div`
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
    color: ${z.titleFg};
  }
`,qn=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`,Jn=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${Bn.primary};
`,Yn=o.p`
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
`,Xn=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
  padding: 10px 40px;
  min-height: 61px;
  box-sizing: border-box;
  background: ${R.white};
  border-top: 1px solid #e8eaec;

  @media (max-width: 520px) {
    padding: 10px 20px;
  }
`,Zn=o.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,Qn=o.button`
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
`,$n=o(Qn)`
  border: none;
  background: transparent;
  color: ${z.emphasisFg};

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,er=o(Qn)`
  border: none;
  background: ${z.emphasisFg};
  color: ${R.white};

  &:hover {
    opacity: 0.9;
  }
`,tr=[{id:`help-center`,title:`Help center article`,desc:`Search forms, contacts, files, folders, images, videos, audios`,icon:`file`},{id:`web-crawler`,title:`Web crawler`,desc:`Search content from websites.`,img:u},{id:`google-drive`,title:`Google Drive`,desc:`Search forms, contacts, files, folders, images, videos, audios`,img:ae},{id:`confluence`,title:`Confluence`,desc:`Search pages, spaces, blogs`,img:S},{id:`sharepoint`,title:`Sharepoint`,desc:`Search sites, pages, files, libraries`,img:p},{id:`box`,title:`Box`,desc:`Search notes, files, folders, images, videos, audios`,img:m}];function nr({onClose:e}){return(0,L.jsx)(V,{width:934,onClose:e,labelledBy:`add-knowledge-title`,children:e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),(0,L.jsxs)(Vn,{children:[(0,L.jsxs)(Hn,{children:[(0,L.jsx)(Un,{id:`add-knowledge-title`,children:`Add knowledge`}),(0,L.jsx)(U,{children:`The more knowledge, the smarter your AI agent and team.`})]}),(0,L.jsx)(Wn,{children:tr.map(e=>(0,L.jsxs)(Gn,{type:`button`,children:[(0,L.jsx)(Kn,{children:e.icon===`file`?(0,L.jsx)(ie,{"aria-hidden":`true`}):(0,L.jsx)(`img`,{src:e.img,alt:``})}),(0,L.jsxs)(qn,{children:[(0,L.jsx)(Jn,{children:e.title}),(0,L.jsx)(Yn,{children:e.desc})]})]},e.id))})]}),(0,L.jsxs)(Xn,{children:[(0,L.jsx)($n,{type:`button`,onClick:e,children:`Cancel`}),(0,L.jsxs)(Zn,{children:[(0,L.jsxs)(Re,{href:`#`,onClick:e=>e.preventDefault(),children:[`See all knowledge options`,(0,L.jsx)(k,{})]}),(0,L.jsx)(er,{type:`button`,onClick:e,children:`Next`})]})]})]})})}var rr=544,ir=433,ar=433,or=866,K=`cubic-bezier(0.16, 1, 0.3, 1)`,sr=1e3,cr=620,lr=s`
  0% {
    opacity: 1;
    transform: translate3d(0, -12px, 0) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx), 420px, 0) rotate(var(--rot));
  }
`,ur=o.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  border-radius: inherit;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`,dr=o.span`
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
`,fr=[`#037f52`,`#1f73b7`,`#8d59b1`,`#d93f4c`,`#f5c518`,`#2f3130`];function pr(){let e=(0,I.useMemo)(()=>Array.from({length:36},(e,t)=>({id:t,left:(t*17+7)%100,size:6+t%5,color:fr[t%fr.length],delay:t%8*40,duration:1400+t%6*180,dx:(t%9-4)*18,rot:(t%2==0?1:-1)*(180+t%5*40),round:t%3==0})),[]);return(0,L.jsx)(ur,{"aria-hidden":`true`,children:e.map(e=>(0,L.jsx)(dr,{$left:e.left,$size:e.size,$color:e.color,$delay:e.delay,$duration:e.duration,$dx:e.dx,$rot:e.rot,$round:e.round},e.id))})}var mr=s`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,hr=o.div`
  width: 100%;
  animation: ${mr} 0.32s ${K} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,gr=o.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;

  /* The customize panel (473) + chat (544) can't fit a capped dialog below
     ~1065px, so stack the panel above the chat as a single column. */
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,_r=o.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$open:e})=>e?ir:0}px;
  opacity: ${({$open:e})=>+!!e};
  transform: translateX(${({$open:e})=>e?`0`:`-8px`});
  background: ${R.white};
  border-right: 1px solid ${z.subtleBorder};
  transition: width 0.44s ${K}, opacity 0.32s ${K},
    transform 0.44s ${K};

  /* Stacked layout: the panel spans full width above the chat and simply
     shows/hides (the width animation is a desktop side-by-side affordance). */
  @media (max-width: 1024px) {
    width: 100%;
    transform: none;
    border-right: none;
    border-bottom: ${({$open:e})=>e?`1px solid ${z.subtleBorder}`:`none`};
    display: ${({$open:e})=>e?`flex`:`none`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,vr=o.div`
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
`,yr=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,br=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,xr=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,Sr=o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Cr=o.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  border-top: 1px solid ${z.subtleBorder};
  background: ${R.white};
`,wr=o.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e||8}px;
`,Tr=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,Er=o.div`
  display: flex;
  align-items: center;
  width: 304px;
  max-width: 100%;
  padding: 10px 12px;
  border: 1px solid #b7b7b3;
  border-radius: 8px;
  background: ${R.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,Dr=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Or=o.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid ${z.subtleBorder};
  border-radius: 12px;
  background: ${R.white};
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.04);
`,kr=o.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
`,Ar=o.img`
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 24px;
  height: auto;
`,jr=o.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
`,Mr=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.titleFg};
`,Nr=o.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${z.titleFg};
`,Pr=o.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  background: ${z.emphasisFg};
  color: ${R.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;

  svg {
    width: 16px;
    height: 16px;
  }
`,Fr=o.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid ${z.buttonBorder};
  border-radius: 99px;
  background: transparent;
  color: ${z.emphasisFg};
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
`,Ir=o(Xt)`
  gap: 4px;
`,Lr=s`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Rr=s`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,zr=o(rn)`
  animation: ${Lr} 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${en}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Br=o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${Rr} 0.4s ${K} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vr=o.div`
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
`,Hr=o.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  background: ${z.blueBg};
  min-height: 560px;
`,Ur=o.div`
  padding: 40px 24px 0;
`,Wr=o.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: #4c67d3;
  color: ${R.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  box-shadow: 0 4px 4px rgba(10, 13, 14, 0.16);
`,Gr=o.div`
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
`,Kr=o(Zt)`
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
`,qr=o(U)`
  opacity: ${({$visible:e})=>+!!e};
  transform: translateY(${({$visible:e})=>e?`0`:`6px`});
  transition: opacity 0.32s ${K}, transform 0.32s ${K};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Jr=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 0.36s ${K};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Yr=o.div`
  overflow: hidden;
  min-height: 0;
`,Xr=o.div`
  flex: 1 1 auto;
  min-height: 12px;
`,Zr=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 8px;
`,Qr=o(un)`
  animation-delay: ${({$index:e})=>e*nn}ms;
`,$r=520,ei=600,ti=[{id:`professional`,title:`Professional`,sub:`Polite and direct`,img:x},{id:`enthusiastic`,title:`Enthusiastic`,sub:`Upbeat and friendly`,img:b},{id:`informal`,title:`Informal`,sub:`Casual and friendly`,img:M}];function ni({onClose:e,onComplete:t,cardRef:n,doneCard:r,doneWidth:i,profile:a}){let[o,s]=(0,I.useState)(!1),[c,l]=(0,I.useState)(`professional`),[u,d]=(0,I.useState)(!1),[f,p]=(0,I.useState)(!1),[m,h]=(0,I.useState)(!0),[g,_]=(0,I.useState)(!1),v=(0,I.useRef)(0),y=a?.suggestedQuestions?.length?a.suggestedQuestions:mn,b=a?.agentName||`AI agent`,x=a?.agentGreeting||`Hi there. Got a question? I’m here to help.`,S=`We gave it starting info from ${a?.host||`your website`}. Ask it a question!`;return(0,I.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,I.useEffect)(()=>{if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){h(!1);return}let e=window.setTimeout(()=>h(!1),2600);return()=>window.clearTimeout(e)},[]),(0,I.useEffect)(()=>{if(g)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){d(!0),p(!0);return}d(!1),p(!1);let e=[window.setTimeout(()=>d(!0),$r),window.setTimeout(()=>p(!0),ei)];return()=>e.forEach(e=>window.clearTimeout(e))},[g]),(0,L.jsx)(V,{width:g?i??sr:o?or:rr,onClose:e,labelledBy:o?`welcome-agent-customize-title`:`welcome-agent-title`,instantOverlay:!0,slowEnter:!0,children:e=>{let i=()=>{_(e=>e||(v.current=window.setTimeout(()=>t?.(),cr),!0))};return g?(0,L.jsx)(hr,{ref:n,children:r?(0,L.jsx)(r,{}):(0,L.jsx)(te,{})}):(0,L.jsxs)(L.Fragment,{children:[m?(0,L.jsx)(pr,{}):null,(0,L.jsx)(B,{type:`button`,"aria-label":`Close`,onClick:e,children:(0,L.jsx)(F,{})}),(0,L.jsxs)(gr,{children:[(0,L.jsxs)(_r,{$open:o,"aria-hidden":!o,children:[(0,L.jsxs)(vr,{children:[(0,L.jsxs)(yr,{children:[(0,L.jsx)(H,{id:`welcome-agent-customize-title`,children:`Start with AI taking the easy questions`}),(0,L.jsxs)(U,{children:[S,` You can edit anytime.`]})]}),(0,L.jsxs)(br,{children:[(0,L.jsx)(xr,{children:`Customize tone and voice`}),(0,L.jsxs)(Sr,{children:[(0,L.jsxs)(wr,{children:[(0,L.jsx)(Tr,{children:`AI agent name`}),(0,L.jsx)(Er,{children:b})]}),(0,L.jsxs)(wr,{$gap:12,children:[(0,L.jsx)(Tr,{children:`Conversation style`}),(0,L.jsx)(Dr,{children:ti.map(e=>(0,L.jsxs)(Or,{children:[(0,L.jsx)(kr,{"aria-hidden":`true`,children:(0,L.jsx)(Ar,{src:e.img,alt:``})}),(0,L.jsxs)(jr,{children:[(0,L.jsx)(Mr,{children:e.title}),e.sub&&(0,L.jsx)(Nr,{children:e.sub})]}),c===e.id?(0,L.jsxs)(Pr,{children:[(0,L.jsx)(C,{"aria-hidden":`true`}),`Selected`]}):(0,L.jsx)(Fr,{type:`button`,onClick:()=>l(e.id),children:`Select`})]},e.id))})]})]})]})]}),(0,L.jsx)(Cr,{children:(0,L.jsx)(W,{type:`button`,onClick:i,children:`I’m done for now`})})]}),(0,L.jsx)(Vr,{$expanded:o,children:o?(0,L.jsxs)(Hr,{children:[(0,L.jsx)(Ur,{children:(0,L.jsx)(Wr,{children:`Ask your AI agent questions`})}),(0,L.jsxs)(Gr,{children:[(0,L.jsxs)(zr,{children:[(0,L.jsx)(an,{"aria-hidden":`true`}),(0,L.jsxs)(on,{children:[(0,L.jsx)(sn,{children:b}),(0,L.jsx)(cn,{children:x})]})]}),(0,L.jsx)(Xr,{"aria-hidden":`true`}),(0,L.jsx)(Jr,{$open:f,children:(0,L.jsx)(Yr,{children:(0,L.jsxs)(Br,{children:[(0,L.jsx)(Zr,{children:y.map((e,t)=>(0,L.jsx)(Qr,{type:`button`,$index:t,children:e},e))}),(0,L.jsxs)(dn,{children:[(0,L.jsx)(fn,{children:`Ask AI agent a question`}),(0,L.jsx)(pn,{type:`button`,children:`Send`})]})]})})})]})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Ir,{children:[(0,L.jsx)(H,{id:`welcome-agent-title`,children:`Your agent is ready`}),(0,L.jsx)(qr,{$visible:u,"aria-hidden":!u,children:S})]}),(0,L.jsxs)(Kr,{$compact:!f,children:[(0,L.jsxs)(zr,{children:[(0,L.jsx)(an,{"aria-hidden":`true`}),(0,L.jsxs)(on,{children:[(0,L.jsx)(sn,{children:b}),(0,L.jsx)(cn,{children:x})]})]}),(0,L.jsx)(Xr,{"aria-hidden":`true`}),(0,L.jsx)(Jr,{$open:f,children:(0,L.jsx)(Yr,{children:(0,L.jsxs)(Br,{children:[(0,L.jsx)(Zr,{children:y.map((e,t)=>(0,L.jsx)(Qr,{type:`button`,$index:t,children:e},e))}),(0,L.jsxs)(dn,{children:[(0,L.jsx)(fn,{children:`Ask AI agent a question`}),(0,L.jsx)(pn,{type:`button`,children:`Send`})]})]})})})]})]})})]}),!o&&(0,L.jsxs)(G,{children:[(0,L.jsx)(Re,{href:`#`,onClick:e=>{e.preventDefault(),s(!0)},children:`Customize tone and voice`}),(0,L.jsx)(W,{type:`button`,onClick:i,children:`I’m done for now`})]})]})}})}var ri=o.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 460px;
  background: #eff9e6;
  overflow: hidden;

  @media (max-width: 900px) {
    min-height: 0;
  }
`;o.div`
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
`;var ii=o.div`
  position: absolute;
  top: 52px;
  left: 424px;
  right: 0;
  bottom: 0;

  @media (max-width: 900px) {
    display: none;
  }
`,ai=o.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: -48px;
  bottom: -40px;
  background: rgba(109, 171, 44, 0.1);
  border-radius: 28px;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.08);
`;o.img`
  position: absolute;
  top: 14px;
  left: 8px;
  width: 620px;
  height: auto;
  display: block;
`,o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,o.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
`,o.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 100px;
  background: ${z.successBg};
  color: ${R.white};

  svg {
    width: 12px;
    height: 12px;
  }
`,o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.emphasisFg};
`;var oi=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${z.emphasisFg};
  color: ${R.white};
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
`,si=o.div`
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
`,ci=o.span`
  display: inline-flex;
  color: #03363d;

  svg {
    width: 45px;
    height: 45px;
  }
`,li=o.span`
  display: block;
  margin-top: 8px;
  font-size: 32px;
  line-height: 1;
`,ui=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;

  @media (max-width: 900px) {
    align-items: center;
  }
`,di=o(G)`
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
`,fi=o.img`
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
`;function pi({onSeePlans:e,onKeepExploring:t,onClose:n}){return(0,L.jsx)(V,{width:1020,onClose:n,labelledBy:`v4-completion-title`,children:()=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(ri,{children:[(0,L.jsxs)(si,{children:[(0,L.jsx)(ui,{children:(0,L.jsx)(ci,{"aria-hidden":`true`,children:(0,L.jsx)(Te,{})})}),(0,L.jsxs)(H,{id:`v4-completion-title`,children:[`You've seen only some of what Zendesk can do`,` `,(0,L.jsx)(li,{role:`img`,"aria-label":`Celebrate`,children:`🎉`})]}),(0,L.jsx)(U,{children:`Now that you've got the essentials down, see your plan options or keep exploring Zendesk.`})]}),(0,L.jsxs)(ii,{"aria-hidden":`true`,children:[(0,L.jsx)(ai,{}),(0,L.jsx)(fi,{src:f,alt:``})]})]}),(0,L.jsxs)(di,{children:[(0,L.jsx)(W,{type:`button`,onClick:e,children:`See plan options`}),(0,L.jsx)(oi,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})})}var mi=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 32px 20px;
  text-align: center;
`,hi=o.p`
  margin: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: 0.354px;
  color: ${z.emphasisFg};
`,gi=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.emphasisFg};
`,_i=o.div`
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
`,vi=o.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 0;
  min-width: 0;
  padding: 20px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${({$recommended:e})=>e?R.white:`#f7f7f7`};
  border: ${({$recommended:e})=>e?`2px solid #406cc4`:`2px solid transparent`};
  box-shadow: ${({$recommended:e})=>e?`0 16px 12px rgba(10, 13, 14, 0.16)`:`none`};
`,yi=o.div`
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
`,bi=o.p`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${z.emphasisFg};
`,xi=o.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
`,Si=o.span`
  font-size: 26px;
  line-height: 32px;
  letter-spacing: 0.354px;
  color: ${z.emphasisFg};
`,Ci=o.div`
  font-size: 12px;
  line-height: 16px;
  color: ${z.emphasisFg};
`,wi=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-bottom: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: ${z.emphasisFg};
  color: ${R.white};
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
`,Ti=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.emphasisFg};
`,Ei=o.div`
  height: 1px;
  width: 100%;
  background: #dcdcda;
`,Di=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${z.emphasisFg};
`,Oi=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,ki=o.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${z.emphasisFg};
`,Ai=o.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  height: 20px;
  padding: 2px 4px;
  border: 1px solid ${z.emphasisFg};
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: ${z.emphasisFg};

  svg {
    width: 12px;
    height: 12px;
  }
`,ji=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`,Mi=o.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${z.emphasisFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,Ni=[{name:`Support Team`,price:`$19`,recommended:!0,tag:`Popular with similar businesses`,desc:`Get up and running fast with streamlined email support`,featuresTitle:`E-mail first support, plus:`,features:[{text:`Facebook and X`},{text:`Customer details and conversation history`},{text:`Contact form and Web Widget`}]},{name:`Suite Team`,price:`$55`,desc:`Automate with AI across email, messaging and live chat, phone and social media`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`AI agents`,ai:!0},{text:`Customer and internal knowledge base`},{text:`Google Analytics for help center`}]},{name:`Suite Growth`,price:`$89`,desc:`Improve your support experience with customer feedback`,featuresTitle:`Multi-channel support, plus:`,features:[{text:`Service level agreements (SLA)`},{text:`Customer satisfaction ratings (CSAT)`},{text:`Light agents with limited access`}]}];function Pi({onNotNow:e,onClose:t,brand:n=`Joe’s Coffee`}){return(0,L.jsx)(V,{width:920,onClose:t,onComplete:e,instantOverlay:!0,labelledBy:`reco-title`,children:e=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(mi,{children:[(0,L.jsxs)(hi,{id:`reco-title`,children:[`Compare plans for `,n]}),(0,L.jsx)(gi,{children:`We recommend Support Team based on your company size and trial usage.`})]}),(0,L.jsx)(_i,{children:Ni.map(e=>(0,L.jsxs)(vi,{$recommended:e.recommended,children:[e.tag&&(0,L.jsx)(yi,{children:e.tag}),(0,L.jsx)(bi,{children:e.name}),(0,L.jsxs)(xi,{children:[(0,L.jsx)(Si,{children:e.price}),(0,L.jsxs)(Ci,{children:[`per agent / month`,(0,L.jsx)(`br`,{}),`billed annually`]})]}),(0,L.jsx)(wi,{type:`button`,children:`Select plan`}),(0,L.jsx)(Ti,{children:e.desc}),(0,L.jsx)(Ei,{}),(0,L.jsx)(Di,{children:e.featuresTitle}),(0,L.jsx)(Oi,{children:e.features.map(e=>(0,L.jsxs)(ki,{children:[e.ai&&(0,L.jsxs)(Ai,{children:[(0,L.jsx)(T,{}),`AI`]}),(0,L.jsx)(`span`,{style:{flex:`1 1 0`,minWidth:0},children:e.text})]},e.text))})]},e.name))}),(0,L.jsxs)(ji,{children:[(0,L.jsx)(Re,{href:`#`,onClick:e=>e.preventDefault(),children:`See all plans`}),(0,L.jsx)(Mi,{type:`button`,onClick:()=>e(`complete`),children:`Not now`})]})]})})}var q=c,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},Fi=q.white,Ii=q.white;q.white,q.white;var Y=`cubic-bezier(0.16, 1, 0.3, 1)`,Li=`cubic-bezier(0.33, 0, 0.2, 1)`,X=360,Ri=720,zi=1e3,Bi=216,Vi=392,Hi=`100%`,Ui=i`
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
`;s`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var Wi=s`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Gi=s`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ki=560,qi=s`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ji=s`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-6px) scale(0.99);
  }
`,Yi=s`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Xi=s`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Zi=s`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Qi=s`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,$i=s`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,ea=o.article`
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
`,ta=o.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,na=o.section`
  margin-bottom: 24px;
`,ra=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ia=o(l)`
  width: 18px;
  height: 18px;
  color: ${J.accent};
  flex-shrink: 0;
`,aa=o.ul`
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
`,oa=o.button`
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
`;function sa(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function ca({children:e}){let t=sa();return(0,L.jsx)(oa,{type:`button`,onMouseMove:t,children:e})}var la=o.span`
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
`;function ua({children:e,icon:t,...n}){let r=sa();return(0,L.jsxs)(oa,{type:`button`,onMouseMove:r,...n,children:[t&&(0,L.jsx)(la,{children:(0,L.jsx)(t,{"aria-hidden":`true`})}),e]})}var da=o.button`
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
`;function fa({children:e,icon:t,...n}){return(0,L.jsxs)(da,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,L.jsx)(t,{"aria-hidden":`true`}),e]})}var pa=o.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  margin-bottom: 20px;
`,ma=o.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`,ha=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ga=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
`,_a=o.div`
  width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`,va=o.div`
  height: 100%;
  background: ${J.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ya=o(pe)`
  && {
    margin: 0;
    color: ${J.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,ba=o.div`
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
`,xa=o.div`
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
`,Sa=o.ul`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
`,Ca=o.div`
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

  ${({$wiping:e})=>e&&t`
      animation: ${Wi} ${Ri}ms ${Li} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,wa=o.li`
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
`,Ta=o.div`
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
`,Ea=o.div`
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
`,Da=o.button`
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
`,Oa=o.div`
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
`,ka=o.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${X}ms ${Y};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Aa=o.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 480px) {
    gap: 16px;
  }
`,ja=o.div`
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
`,Ma=o.span`
  display: inline-flex;
  transition: transform ${X}ms ${Y};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Na=o.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,Pa=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,Fa=o.button`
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

  ${({$done:e})=>e&&t`
      animation: ${$i} 0.32s ${Y} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Ia=o.button`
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
`,La=o.button`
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
`,Ra=o(La)`
  height: 40px;
  padding: 10px 16px;
  background: ${J.emphasis};
  color: ${q.white};
`,za=o(La)`
  background: transparent;
  color: ${J.emphasis};
`,Ba=o.button`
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
`,Va=o.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,Ha=o.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
  white-space: nowrap;
`,Ua=o.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${J.eyebrowFg};
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`,Wa=o.span`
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
`,Ga=o.span`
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
`;function Ka(e){let t=e.match(/^(.*\.)([^.]+\.[^.]+)$/);return t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`span`,{children:t[1]}),(0,L.jsx)(`wbr`,{}),(0,L.jsx)(`span`,{children:t[2]})]}):e}var qa=s`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ja=s`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,Ya=o.div`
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
  animation: ${({$closing:e})=>e?t`
          ${Ja} 0.22s ease-in both
        `:t`
          ${qa} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xa=o.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${J.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,Za=o.div`
  flex: 1 1 0;
  min-width: 0;
`,Qa=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.successFg};
`,$a=o.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,eo=o.button`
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
`,to=3200,no=220;function ro({onDismiss:e}){let[t,n]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),to);return()=>window.clearTimeout(e)},[]),(0,I.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,no);return()=>window.clearTimeout(n)},[t,e]),(0,L.jsxs)(Ya,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,L.jsx)(Xa,{"aria-hidden":`true`,children:(0,L.jsx)(v,{})}),(0,L.jsxs)(Za,{children:[(0,L.jsx)(Qa,{children:`Copied email to clipboard`}),(0,L.jsx)($a,{children:`Send an email to see how your support is shaping up`})]}),(0,L.jsx)(eo,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,L.jsx)(F,{})})]})}var io={primary:Ra,basic:za};function ao(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,L.jsx)(fa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,L.jsx)(ua,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,L.jsxs)(Ba,{type:`button`,onClick:e.onClick,...t,children:[(0,L.jsx)(_e,{"aria-hidden":`true`}),(0,L.jsxs)(Va,{children:[(0,L.jsx)(Ha,{children:e.label}),(0,L.jsx)(Ua,{children:e.sublabel})]})]},e.label);let n=io[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,L.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,L.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,L.jsx)(i,{"aria-hidden":`true`})]},e.label)}function oo(e){return(0,L.jsx)(lo,{children:e.map(e=>(0,L.jsxs)(uo,{children:[(0,L.jsx)(fo,{children:e.heading}),ao({...e,sublabel:void 0}),e.sublabel&&(0,L.jsx)(Ga,{children:Ka(e.sublabel)})]},e.heading))})}function so(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,L.jsxs)(lo,{children:[t&&(0,L.jsxs)(uo,{children:[(0,L.jsx)(fo,{children:`For admins like you`}),ao(t)]}),n&&(0,L.jsxs)(uo,{children:[(0,L.jsx)(fo,{children:`For your team`}),ao(n)]})]})}var co=(0,I.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(0,L.jsxs)(Pa,{"data-accordion-chrome":!0,$open:t,children:[t?(0,L.jsx)(A,{tag:`h3`,isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,L.jsx)(se,{tag:`h3`,style:{margin:0,color:J.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,L.jsx)(pe,{style:{margin:0,color:J.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,L.jsxs)(wa,{ref:d,"data-v7-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[t&&(0,L.jsx)(Ea,{"data-row-glow":!0,"aria-hidden":`true`,children:(0,L.jsx)(`img`,{src:n?`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_246)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_246)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_246'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_246'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_246'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23C6E8A1'/%3e%3cstop%20offset='1'%20stop-color='%23EFF9E6'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`:`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='280'%20height='280'%20viewBox='0%200%20280%20280'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='AI/Glow'%20opacity='0.5'%20filter='url(%23filter0_f_0_108)'%3e%3ccircle%20cx='140'%20cy='140'%20r='108'%20fill='url(%23paint0_radial_0_108)'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_f_0_108'%20x='0'%20y='0'%20width='280'%20height='280'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeGaussianBlur%20stdDeviation='16'%20result='effect1_foregroundBlur_0_108'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_0_108'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(140%20140)%20rotate(-90)%20scale(108)'%3e%3cstop%20stop-color='%23406CC4'%20stop-opacity='0.32'/%3e%3cstop%20offset='1'%20stop-color='%23406CC4'%20stop-opacity='0.08'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e`,alt:``})}),(0,L.jsxs)(Na,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,L.jsx)(Fa,{type:`button`,"data-accordion-control":!0,$done:n,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,L.jsx)(y,{"aria-hidden":`true`}):(0,L.jsx)(ye,{"aria-hidden":`true`})}),p,(0,L.jsx)(Ia,{type:`button`,"data-accordion-control":!0,onClick:e=>{e.stopPropagation(),l()},"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,L.jsx)(Ma,{$open:t,"aria-hidden":`true`,children:(0,L.jsx)(N,{})})})]}),(0,L.jsx)(ka,{$open:t,children:(0,L.jsxs)(Aa,{children:[t&&s.length>0&&(0,L.jsxs)(ja,{children:[c===`copilot-columns`?so(s):c===`headed-columns`?oo(s):s.map(e=>ao(e)),c!==`headed-columns`&&s.filter(e=>e.variant===`share-email`&&e.sublabel).map(e=>(0,L.jsx)(Wa,{children:e.sublabel},e.sublabel))]}),t&&(0,L.jsx)(Oa,{children:(0,L.jsx)(Da,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),lo=o.div`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 32px;
  align-items: start;
  width: 100%;

  @media (max-width: 480px) {
    justify-content: space-evenly;
    gap: 8px;
  }
`,uo=o.div`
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
`,fo=o.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,po=o.aside`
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
`,mo=o.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Ki}ms ${Y}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ho=o.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,go=o.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e,$duration:n})=>e?t`${e} ${n??X}ms ${n?`cubic-bezier(0.33, 0, 0.2, 1)`:Y} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function _o(e,t){return e&&t?J.green100:J.blue200}var vo=[`What can copilot do?`,`Help me get started`],yo={"ai-agent":ne,knowledge:fe,copilot:j,default:xe},bo={"ai-agent":ue,knowledge:oe,copilot:re},xo=`support@joescoffee.zendesk.com`;function So(e,{agentReady:t=!1,viewLabel:n=null}={}){return n?[{label:n,icon:be,variant:`primary`}]:e?[{label:`Ask AI agent customer questions`,icon:be,variant:`primary`}]:t?[{label:`Check out your agent`,icon:be,variant:`primary`}]:[{label:`Create an AI agent`,icon:be,variant:`primary`}]}function Co(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function wo(e,t=!1){return e.id===`ai-agent`?Co(t):e.description}var Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:be,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:ve,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Guides agents, helps admins.`,layout:`copilot-columns`,actions:[{label:`What it does`,icon:l,variant:`copilot-prompt`,column:`admin`},{label:`See a ticket`,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Connect your email, or start with one we made for you.`,layout:`headed-columns`,actions:[{heading:`Already have one`,label:`Connect email`,icon:he,variant:`primary`},{heading:`Need one now`,label:`Copy address`,sublabel:xo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:ge,variant:`primary`}]}],To=Z.length;function Eo(e){return e?Z.findIndex(t=>t.id===e):-1}function Do(e){return e===`knowledge`}function Oo(e){return e===`copilot`}var Q=`idle`;function ko(e,t){return e&&t?t:Q}function Ao(e){return e===Q?Se:yo[e]||yo.default}function jo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v7-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function Mo({aiGlowOpen:e,openRowDone:t}){return e?(0,L.jsx)(Ta,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,L.jsx)(`img`,{src:t?Ce:we,alt:``})}):null}function No({taskId:e,active:t,done:n,forceDirection:r,fixedSide:i=!1,revealMs:a}){let o=ko(t,e),s=(0,I.useRef)(o),c=(0,I.useRef)(!0),l=a??X,u=typeof a==`number`,[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:u});(0,I.useEffect)(()=>{f(!0)},[]),(0,I.useLayoutEffect)(()=>{if(c.current){c.current=!1,s.current=o;return}let e=s.current;if(e===o)return;let t=Eo(e===Q?null:e),n=Eo(o===Q?null:o),i=1;r===1||r===-1?i=r:t<0&&n>=0?i=1:n<0&&t>=0?i=-1:n>t?i=1:n<t&&(i=-1),m({outgoingVisualKey:e||null,incomingVisualKey:o,direction:i,animateEnter:e===Q});let a=window.setTimeout(()=>{m({outgoingVisualKey:null,incomingVisualKey:o,direction:1,animateEnter:!1}),s.current=o},l);return()=>window.clearTimeout(a)},[o,r,l]);let h=_o(t,n),g=p.incomingVisualKey??o,_=g===Q,v=Do(g),y=Oo(g),b=u?qi:p.direction>0?Yi:Xi,x=u?Ji:p.direction>0?Zi:Qi;return(0,L.jsxs)(po,{$fixedSide:i,"aria-label":`Task preview`,children:[(0,L.jsx)(mo,{$color:h,$animate:d}),(0,L.jsxs)(ho,{children:[p.outgoingVisualKey&&(0,L.jsx)(go,{$layered:!0,$idleVisual:p.outgoingVisualKey===Q,$copilotVisual:Oo(p.outgoingVisualKey),$knowledgeVisual:Do(p.outgoingVisualKey),$animation:x,$duration:u?l:void 0,src:Ao(p.outgoingVisualKey),alt:``}),g&&(0,L.jsx)(go,{$layered:!!p.outgoingVisualKey,$idleVisual:_,$copilotVisual:y,$knowledgeVisual:v,$animation:p.outgoingVisualKey||p.animateEnter?b:void 0,$duration:u?l:void 0,src:Ao(g),alt:_?``:bo[g]??``})]})]})}function Po(){let e=Z[0];return(0,L.jsx)(Sa,{children:(0,L.jsx)(co,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:wo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})})}function Fo({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1,initialModal:i=null,hideCopilot:a=!1,afterHeader:o=null,essentialsSectionTitle:s=`Set up your trial essentials`,essentialsHeading:c,onAllDone:l=null,profile:u=null,initialDone:d=null,agentViewLabel:f=null,onViewAgent:p=null}){let m=u?.launchpad,h=m?.supportEmail||xo,g=e>(0,I.useRef)(e).current,_=r&&!g&&!d,[v,y]=(0,I.useState)(()=>d?Z.find(e=>!d.includes(e.id))?.id??null:r?null:Z[0].id),[b,x]=(0,I.useState)(()=>d?Object.fromEntries(d.map(e=>[e,!0])):{}),[S,C]=(0,I.useState)(null),[w,T]=(0,I.useState)(i===`ask-agent`?`ask-agent`:null),[ee,E]=(0,I.useState)(!1),D=(0,I.useRef)(b),O=(0,I.useRef)(0),k=(0,I.useRef)(null),[te,ne]=(0,I.useState)(null),[re,ie]=(0,I.useState)(null),j=(0,I.useCallback)(e=>e===`ai-agent`?g||!!b[`ai-agent`]:!!b[e],[g,b]),M=(0,I.useCallback)(()=>{let e=k.current,{openRowGradient:t,aiGlowOpen:n}=jo(e,v);ne(t),ie(n)},[v]);(0,I.useEffect)(()=>{D.current=b},[b]),(0,I.useEffect)(()=>()=>window.clearTimeout(O.current),[]),(0,I.useEffect)(()=>{if(!S)return;let e=window.setTimeout(()=>C(null),Ri);return()=>window.clearTimeout(e)},[S]),(0,I.useEffect)(()=>{!g||!t||(x(e=>({...e,"ai-agent":!0})),y(`knowledge`))},[g,t]);let ae=v?j(v):!1,oe=e=>{y(t=>t===e?null:e)},N=(e,t)=>{if(t.stopPropagation(),b[e]){window.clearTimeout(O.current),C(null),x(t=>({...t,[e]:!1})),y(e);return}C(e),x(t=>({...t,[e]:!0})),window.clearTimeout(O.current),O.current=window.setTimeout(()=>{let t=D.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&y(r.id)},zi)},ce=Z.reduce((e,t)=>t.id===`ai-agent`?e+(g||b[`ai-agent`]?1:0):e+ +!!b[t.id],0),le=ce===To,[ue,P]=(0,I.useState)(!1),[de,fe]=(0,I.useState)(!1),[pe,me]=(0,I.useState)(!1),F=(0,I.useRef)(!1);(0,I.useEffect)(()=>{le&&!F.current&&(F.current=!0,l?l():P(!0))},[le,l]);let he=(0,I.useCallback)(()=>{P(!1),fe(!0)},[]),ge=(0,I.useCallback)(()=>{P(!1),me(!0)},[]),_e=(0,I.useCallback)(()=>{fe(!1),P(!0)},[]),ve=(0,I.useCallback)(()=>{fe(!1),me(!0)},[]);(0,I.useLayoutEffect)(()=>{M();let e=k.current;if(!e)return;let t=v?e.querySelector(`[data-v7-accordion-item][data-task-id="${v}"]`):null,n=new ResizeObserver(M);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,M),()=>{n.disconnect(),window.removeEventListener(`resize`,M)}},[v,M,g,t,S,b]);let ye=(0,I.useCallback)(async()=>{try{await navigator.clipboard.writeText(h)}catch{let e=document.createElement(`textarea`);e.value=h,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}E(!0)},[h]),be=(0,I.useCallback)(()=>E(!1),[]),xe=(e,t=!1,{agentReady:n=!1}={})=>(e.id===`ai-agent`?So(t,{agentReady:n,viewLabel:f}):e.actions).map(t=>e.id===`ai-agent`?{...t,onClick:p||(()=>T(`ask-agent`))}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>T(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>T(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>T(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>T(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,sublabel:h,onClick:ye}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>T(`invite-team`)}:t),Se=e=>{let r=e.id===`ai-agent`;if(r&&_)return(0,L.jsx)(co,{taskId:e.id,open:v===e.id,done:!1,wiping:!1,title:e.title,description:wo(e,!1),actions:xe(e,!1,{agentReady:!0}),actionsLayout:e.layout,onToggle:()=>oe(e.id),onToggleDone:t=>N(e.id,t)},e.id);if(r&&g)return(0,L.jsx)(co,{taskId:e.id,ref:n,hidden:!t,open:v===e.id,done:!0,wiping:!1,title:e.title,description:wo(e,!0),actions:xe(e,!0),actionsLayout:e.layout,onToggle:()=>oe(e.id),onToggleDone:t=>N(e.id,t)},e.id);let i=!_&&v===e.id,a=e.id===`ai-agent`?j(`ai-agent`):!!b[e.id];return(0,L.jsx)(co,{taskId:e.id,open:i,done:a,wiping:S===e.id,title:e.title,description:wo(e,a),actions:xe(e,a),actionsLayout:e.layout,onToggle:()=>oe(e.id),onToggleDone:t=>N(e.id,t)},e.id)},Ce=_&&v===`ai-agent`,we=Ce?`ai-agent`:v,Te=Ce||!_&&!!v,R=Ce?!1:we?j(we):!1;return pe?(0,L.jsx)(ms,{}):(0,L.jsxs)(ea,{"aria-labelledby":`launchpad-heading`,children:[(0,L.jsx)(Ui,{}),(0,L.jsx)(zo,{}),o,!a&&(0,L.jsx)(Bo,{}),(0,L.jsxs)(`section`,{"aria-labelledby":`essentials-heading`,children:[(0,L.jsxs)(pa,{children:[(0,L.jsxs)(ma,{children:[(0,L.jsxs)(ha,{children:[(0,L.jsx)(A,{id:`essentials-heading`,tag:`h2`,style:{margin:0,color:J.defaultFg},children:c??s}),(0,L.jsx)(se,{style:{margin:0,color:J.descFg},children:`We've started your trial with content from your website. Keep going to see more.`})]}),(0,L.jsxs)(ya,{children:[ce,` of `,To,` completed`]})]}),(0,L.jsx)(ga,{children:(0,L.jsx)(_a,{role:`meter`,"aria-label":`Trial essentials completed`,"aria-valuemin":0,"aria-valuemax":To,"aria-valuenow":ce,children:(0,L.jsx)(va,{style:{width:`${ce/To*100}%`}})})})]}),(0,L.jsxs)(ba,{children:[(0,L.jsxs)(xa,{ref:k,children:[(0,L.jsx)(Mo,{aiGlowOpen:re,openRowDone:ae}),te&&S===v&&(0,L.jsx)(Ca,{$top:te.top,$height:te.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,L.jsx)(Sa,{"data-v7-accordion":!0,children:Z.map(e=>Se(e))})]}),(0,L.jsx)(No,{taskId:we,active:Te,done:R})]})]}),w===`articles`&&(0,L.jsx)(Yt,{variant:`knowledge`,includeCrawlerFirst:!0,articles:m?.articles,onClose:()=>T(null),onResolved:()=>T(null)}),w===`add`&&(0,L.jsx)(nr,{onClose:()=>T(null)}),w===`ask-agent`&&(0,L.jsx)(xn,{profile:u,onClose:()=>T(null)}),w===`example-ticket`&&(0,L.jsx)(bn,{ticket:m?.ticket,onClose:()=>T(null)}),w===`connect-email`&&(0,L.jsx)(An,{onClose:()=>T(null)}),w===`invite-team`&&(0,L.jsx)(zn,{onClose:()=>T(null)}),ue&&!de&&(0,L.jsx)(pi,{onSeePlans:he,onKeepExploring:ge,onClose:()=>P(!1)}),de&&(0,L.jsx)(Pi,{brand:u?.brand,onNotNow:ve,onClose:_e}),ee&&(0,Ee.createPortal)((0,L.jsx)(ro,{onDismiss:be}),document.body)]})}var Io=()=>Object.fromEntries(Z.map(e=>[e.id,!0]));function Lo(){let[e,t]=(0,I.useState)(null),[n,r]=(0,I.useState)(Io),[i,a]=(0,I.useState)(null),[o,s]=(0,I.useState)(null),[c,l]=(0,I.useState)(!1),u=(0,I.useRef)(null),[d,f]=(0,I.useState)(null),[p,m]=(0,I.useState)(null),h=(0,I.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=jo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,I.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),Ri);return()=>window.clearTimeout(e)},[i]),(0,I.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v7-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,I.useCallback)(async()=>{try{await navigator.clipboard.writeText(xo)}catch{let e=document.createElement(`textarea`);e.value=xo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,I.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?So(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Check out your agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`copilot`&&t.label===`See a ticket`?{...t,onClick:()=>s(`example-ticket`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Ui,{}),(0,L.jsxs)(ba,{children:[(0,L.jsxs)(xa,{ref:u,children:[(0,L.jsx)(Mo,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,L.jsx)(Ca,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,L.jsx)(Sa,{"data-v7-accordion":!0,children:Z.map(t=>{let r=!!n[t.id];return(0,L.jsx)(co,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:wo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,L.jsx)(No,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,L.jsx)(Yt,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,L.jsx)(nr,{onClose:()=>s(null)}),o===`ask-agent`&&(0,L.jsx)(xn,{onClose:()=>s(null)}),o===`example-ticket`&&(0,L.jsx)(bn,{onClose:()=>s(null)}),o===`connect-email`&&(0,L.jsx)(An,{onClose:()=>s(null)}),o===`invite-team`&&(0,L.jsx)(zn,{onClose:()=>s(null)}),c&&(0,Ee.createPortal)((0,L.jsx)(ro,{onDismiss:b}),document.body)]})}var Ro=ea;function zo(){return(0,L.jsxs)(ta,{children:[(0,L.jsx)(pe,{style:{margin:0,color:J.eyebrowFg},children:`Launchpad`}),(0,L.jsx)(P,{id:`launchpad-heading`,tag:`h1`,style:{margin:0,fontSize:`clamp(22px, 5vw, 26px)`,lineHeight:`1.25`,color:J.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function Bo(){return(0,L.jsxs)(na,{children:[(0,L.jsxs)(ra,{children:[(0,L.jsx)(A,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Get help from admin copilot`}),(0,L.jsx)(ia,{"aria-hidden":`true`})]}),(0,L.jsx)(aa,{children:vo.map(e=>(0,L.jsx)(`li`,{children:(0,L.jsx)(ca,{children:e})},e))})]})}var Vo=c,$={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},Ho=1800,Uo=110,Wo=`cubic-bezier(0.16, 1, 0.3, 1)`,Go=392,Ko=s`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,qo=o.section`
  animation: ${Ko} 0.55s ${Wo} both;
  animation-delay: ${({$index:e=0})=>e*Uo}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Jo=o.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,Yo=o.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Xo=o.div`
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
`,Zo=o.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Qo=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,$o=o.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,es=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ts=o.div`
  display: flex;
  border-bottom: 1px solid ${$.cardBorder};
`,ns=o.button`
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
`,rs=o.div`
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
`,is=o.div`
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
`,as=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${$.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,os=o.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,ss=o(pe)`
  && {
    margin: 0;
    color: ${$.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,cs=o.button`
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
`,ls=o.div`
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
`,us=[`{More stuff}`,`Trial essentials`];us[0];var ds=us[1],fs=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function ps(){let[e,t]=(0,I.useState)(us[0]);return(0,L.jsxs)(Ro,{"aria-label":`Launchpad`,children:[(0,L.jsx)(qo,{$index:0,children:(0,L.jsx)(zo,{})}),(0,L.jsxs)(Jo,{children:[(0,L.jsx)(qo,{$index:1,children:(0,L.jsx)(Bo,{})}),(0,L.jsx)(qo,{$index:2,children:(0,L.jsxs)(Yo,{children:[(0,L.jsx)(A,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Team performance`}),(0,L.jsxs)(Xo,{children:[(0,L.jsx)(Zo,{children:(0,L.jsx)(ce,{"aria-hidden":`true`})}),(0,L.jsxs)(Qo,{children:[(0,L.jsx)(se,{isBold:!0,style:{margin:0,color:$.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,L.jsx)(se,{style:{margin:0,color:$.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,L.jsx)(qo,{$index:3,children:(0,L.jsxs)(Yo,{children:[(0,L.jsx)($o,{children:(0,L.jsxs)(es,{children:[(0,L.jsx)(A,{tag:`h2`,style:{margin:0,color:$.defaultFg},children:`Keep exploring`}),(0,L.jsx)(pe,{style:{margin:0,color:$.descFg},children:`Get the most out of your x-day trial`})]})}),(0,L.jsx)(ts,{role:`tablist`,children:us.map(n=>(0,L.jsx)(ns,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===ds?(0,L.jsx)(Lo,{}):(0,L.jsxs)(rs,{children:[(0,L.jsx)(is,{children:fs.map(e=>(0,L.jsxs)(as,{children:[(0,L.jsxs)(os,{children:[(0,L.jsx)(se,{style:{margin:0,color:$.defaultFg},children:e.title}),(0,L.jsx)(ss,{children:e.subtitle})]}),(0,L.jsx)(cs,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,L.jsx)(N,{"aria-hidden":`true`})})]},e.id))}),(0,L.jsx)(ls,{"aria-hidden":`true`,children:(0,L.jsx)(`img`,{src:xe,alt:``})})]})]})})]})]})}function ms(){let[e,t]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),Ho);return()=>window.clearTimeout(e)},[]),e?(0,L.jsx)(ps,{}):(0,L.jsx)(le,{})}export{ni as i,Po as n,Fo as r,ms as t};