import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{a,i as ee,n as te,s as ne}from"./V7PostTrialLaunchpad-ZMKhsmqF.js";import{a as re,c as ie,o as ae,s as oe}from"./check-circle-fill-C_mYPkWg.js";import{t as o}from"./LaunchpadMainContent-kMdWzoay.js";import{t as s}from"./ThemeProvider-zZ9YyecT.js";import{i as se,n as ce,r as le,t as c}from"./figmaTasks-B9R_vG4b.js";import{t as ue}from"./AdminCopilotPanel-pmc_GFC8.js";import{t as l}from"./flora-BgPIpdj7.js";import{t as de}from"./OnboardingFlow-OpNqSn7J.js";var u=t(i(),1),d=r(),f=n`
  [data-show-changes='true'] [data-change-target] {
    outline: 2px dashed #9ad12a !important;
    outline-offset: 4px;
    border-radius: 10px;
  }

  [data-show-changes='true'] [data-change-target='cta-breathe'],
  [data-show-changes='true'] [data-change-target='cta-mask'] {
    outline-offset: 6px;
    border-radius: 99px !important;
  }

  [data-show-changes='true'] [data-change-target]::after {
    content: attr(data-change-label);
    position: absolute;
    z-index: 40;
    top: -10px;
    left: 10px;
    transform: translateY(-100%);
    max-width: min(220px, 70vw);
    padding: 3px 8px;
    border-radius: 6px;
    background: #1f272d;
    color: #d1f470;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: 0.01em;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 4px 12px rgba(10, 13, 14, 0.22);
  }

  [data-show-changes='true'] [data-change-target='cta-breathe']::after,
  [data-show-changes='true'] [data-change-target='cta-mask']::after {
    top: -6px;
    left: 50%;
    transform: translate(-50%, -100%);
  }
`,p=e.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,m=e.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-weight: 600;
  color: #fff;

  input {
    margin: 0;
    accent-color: #d1f470;
  }
`,h=e.a`
  color: #d1f470;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;function g({changes:e=[],showChanges:t,onToggle:n,backHref:r=`../`}){return e.length?(0,d.jsxs)(p,{children:[(0,d.jsxs)(m,{children:[(0,d.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),`Highlight changes`]}),(0,d.jsx)(h,{href:r,children:`Back`})]}):(0,d.jsx)(p,{children:(0,d.jsx)(h,{href:r,children:`Back`})})}var _=e.aside`
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 1500;
  width: min(360px, calc(100vw - 32px));
  max-height: min(70vh, 560px);
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: rgba(20, 22, 21, 0.94);
  color: #f4f6f7;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow: hidden;
`,v=e.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 2px solid #5b8def;
    outline-offset: -2px;
  }
`,y=e.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,b=e.span`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9aa3a7;
`,x=e.span`
  font-size: 13px;
  font-weight: 650;
  line-height: 1.3;
`,S=e.span`
  flex-shrink: 0;
  font-size: 12px;
  color: #c2c8cc;
`,C=e.div`
  padding: 0 14px 14px;
  overflow: auto;
  font-size: 12px;
  line-height: 1.45;
  color: #d8dcde;
`,w=e.section`
  margin-top: 12px;

  &:first-child {
    margin-top: 0;
  }
`,T=e.h3`
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #9aa3a7;
`,E=e.ul`
  margin: 0;
  padding: 0 0 0 16px;
`,D=e.li`
  margin: 0 0 4px;
`,O=e.code`
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: #f0f4f5;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  padding: 1px 5px;
`,k=e.pre`
  margin: 0;
  padding: 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.35);
  color: #e8ecee;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
`,A=a;function fe({defaultOpen:e=!0}){let[t,n]=(0,u.useState)(e);return(0,d.jsxs)(_,{"aria-label":`Developer implementation guidance for tip and pulse`,children:[(0,d.jsxs)(v,{type:`button`,"aria-expanded":t,onClick:()=>n(e=>!e),children:[(0,d.jsxs)(y,{children:[(0,d.jsx)(b,{children:`For engineers`}),(0,d.jsx)(x,{children:`Tip + pulse · production spec`})]}),(0,d.jsx)(S,{"aria-hidden":`true`,children:t?`▾`:`▸`})]}),t?(0,d.jsxs)(C,{children:[(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Sequence`}),(0,d.jsxs)(E,{children:[(0,d.jsxs)(D,{children:[`t = `,(0,d.jsx)(O,{children:`0`}),` — Ask AI card open / Launchpad ready`]}),(0,d.jsxs)(D,{children:[`t = `,(0,d.jsxs)(O,{children:[A.sequence.pulseDelayMs,`ms`]}),` — start CTA pulse`]}),(0,d.jsxs)(D,{children:[`t = `,(0,d.jsxs)(O,{children:[A.sequence.pulseDelayMs+A.sequence.tipAfterPulseMs,`ms`]}),` — show Flora tip (`,(0,d.jsxs)(O,{children:[`+`,A.sequence.tipAfterPulseMs,`ms`]}),` after pulse)`]}),(0,d.jsxs)(D,{children:[`Tip settle `,(0,d.jsxs)(O,{children:[A.tipEnter.settleMs,`ms`]}),`, then enter anim`,` `,(0,d.jsxs)(O,{children:[A.tipEnter.durationMs,`ms`]})]}),(0,d.jsxs)(D,{children:[`t = tip show + `,(0,d.jsxs)(O,{children:[A.sequence.autoDismissMs,`ms`]}),` — auto-dismiss tip + pulse together (if still open)`]})]})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Flora TooltipDialog (Code Connect)`}),(0,d.jsx)(k,{children:`import { TooltipDialog } from "${A.tooltip.importFrom}";

<TooltipDialog
  referenceElement={ctaRef.current}
  placement="${A.tooltip.placement}"
  hasArrow
  focusOnMount={false}
  onClose={dismiss}
>
  <TooltipDialog.Title>${A.tooltip.title}</TooltipDialog.Title>
  <TooltipDialog.Body>${A.tooltip.body}</TooltipDialog.Body>
  <TooltipDialog.Close aria-label="Dismiss guidance" />
</TooltipDialog>`}),(0,d.jsxs)(E,{children:[(0,d.jsxs)(D,{children:[`Figma: `,A.tooltip.figmaNode]}),(0,d.jsxs)(D,{children:[`Visual: bg `,(0,d.jsx)(O,{children:A.tooltip.bg}),`, radius `,(0,d.jsxs)(O,{children:[A.tooltip.radiusPx,`px`]}),`, pad `,(0,d.jsxs)(O,{children:[A.tooltip.paddingPx,`px`]}),`, width`,` `,(0,d.jsxs)(O,{children:[A.tooltip.widthPx,`px`]})]}),(0,d.jsxs)(D,{children:[`Shadow: `,(0,d.jsx)(O,{children:A.tooltip.shadow})]})]})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Tip enter motion`}),(0,d.jsxs)(E,{children:[(0,d.jsxs)(D,{children:[`Wait `,(0,d.jsxs)(O,{children:[A.tipEnter.settleMs,`ms`]}),` after mount so Floating UI can place the tip (avoids jump)`]}),(0,d.jsxs)(D,{children:[`Then animate opacity `,A.tipEnter.fromOpacity,`→1 and translateY`,` `,(0,d.jsxs)(O,{children:[A.tipEnter.fromTranslateYPx,`px`]}),`→0`]}),(0,d.jsxs)(D,{children:[`Duration `,(0,d.jsxs)(O,{children:[A.tipEnter.durationMs,`ms`]}),`, easing`,` `,(0,d.jsx)(O,{children:A.tipEnter.easing})]}),(0,d.jsx)(D,{children:`Do not scale the tip — it fights the Flora nubbin`}),(0,d.jsx)(D,{children:`Animate the tip node only, never the Floating UI wrapper transform`})]})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Open card layout (Figma)`}),(0,d.jsxs)(E,{children:[(0,d.jsxs)(D,{children:[A.openCard.figmaNode,` · pad `,(0,d.jsx)(O,{children:A.openCard.padding}),` · gap`,` `,(0,d.jsxs)(O,{children:[A.openCard.sectionGapPx,`px`]})]}),(0,d.jsxs)(D,{children:[`Actions / Mark as done indent `,(0,d.jsxs)(O,{children:[A.openCard.actionsIndentPx,`px`]}),` · CTA gap `,(0,d.jsxs)(O,{children:[A.openCard.actionsGapPx,`px`]})]}),(0,d.jsxs)(D,{children:[`Fill `,(0,d.jsx)(O,{children:A.openCard.fill}),` (blue/100)`]})]})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`CTA pulse`}),(0,d.jsxs)(E,{children:[(0,d.jsxs)(D,{children:[A.pulse.figmaNode,` · cycle `,(0,d.jsxs)(O,{children:[A.pulse.cycleMs,`ms`]}),` ·`,` `,(0,d.jsx)(O,{children:A.pulse.easing})]}),(0,d.jsxs)(D,{children:[`Dual ring peak `,(0,d.jsxs)(O,{children:[A.pulse.ringPeakPx,`px`]}),` /`,` `,(0,d.jsxs)(O,{children:[A.pulse.glowPeakPx,`px`]}),` — no button scale`]}),(0,d.jsx)(D,{children:`Stop with tip on dismiss / engage / auto`})]})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Dismiss`}),(0,d.jsx)(E,{children:A.dismiss.map(e=>(0,d.jsx)(D,{children:e},e))})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Reduced motion`}),(0,d.jsx)(E,{children:(0,d.jsx)(D,{children:A.a11y.reducedMotion})})]}),(0,d.jsxs)(w,{children:[(0,d.jsx)(T,{children:`Source of truth in this repo`}),(0,d.jsxs)(E,{children:[(0,d.jsx)(D,{children:(0,d.jsx)(O,{children:`src/v13/engagement/guidanceMotion.js`})}),(0,d.jsx)(D,{children:(0,d.jsx)(O,{children:`src/v10/RecommendedTaskGuidance.jsx`})}),(0,d.jsxs)(D,{children:[`Timing wired in `,(0,d.jsx)(O,{children:`src/v10/V7Launchpad.jsx`})]})]})]})]}):null]})}var j=`sample-ticket`;function pe(){try{return new URLSearchParams(window.location.search).get(`changes`)===`1`}catch{return!1}}function me(){try{let e=new URLSearchParams(window.location.search).get(`open`);return e&&c.some(t=>t.id===e)?e:null}catch{return null}}function M(e){try{let t=new URL(window.location.href);e?t.searchParams.set(`changes`,`1`):t.searchParams.delete(`changes`),window.history.replaceState({},``,t)}catch{}}function N(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var P=n`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({theme:e})=>l(e,`canvas`)};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`,F=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({theme:e})=>l(e,`canvas`)};
`,I=e.header`
  flex-shrink: 0;
`,L=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,R=e.nav`
  display: flex;
  flex-shrink: 0;
`,z=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({theme:e})=>l(e,`canvas`)};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  & > article {
    background: ${({theme:e})=>l(e,`canvas`)};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,he=e.div`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1500;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font-size: 12px;
  line-height: 1.35;
  max-width: 200px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);
`;function B({highlightVariant:e=`pulse`,label:t=`V13 · Pulse`,summary:n=`Reply + Solved → checked-task drop-in → pulse on remaining essentials.`,mode:r=`flow`,backHref:i=`../`,changes:a=[],guidanceAppearance:l=null,showGuidanceSpec:p=!1}){let m=r===`launchpad`,h=(0,u.useMemo)(()=>me(),[]),[_,v]=(0,u.useState)(m?`launchpad`:`onboarding`),[y,b]=(0,u.useState)(null),[x,S]=(0,u.useState)(!1),[C,w]=(0,u.useState)(m),[T,E]=(0,u.useState)(pe),D=(0,u.useCallback)(e=>{E(e),M(e)},[]),O=(0,u.useMemo)(()=>{let e={};return a.forEach(t=>{t.target&&(e[t.target]=t.title)}),e},[a]),[k,A]=(0,u.useState)(0),[B,ge]=(0,u.useState)(`admin-center`),[V,H]=(0,u.useState)(!1),[_e,ve]=(0,u.useState)(!p),[ye,U]=(0,u.useState)(0),[W,G]=(0,u.useState)(null),[be,K]=(0,u.useState)(!0),[q,J]=(0,u.useState)(!1),Y=(0,u.useRef)(null),X=(0,u.useRef)(null),Z=(0,u.useMemo)(()=>c.find(e=>e.id===j),[]),Q=(0,u.useCallback)(()=>(0,d.jsx)(te,{task:Z}),[Z]),xe=(0,u.useMemo)(()=>{let e=y?.launchpad?.ticket||y?.ticket||null;if(e)return{...e,subject:e.subject||y?.ticketSubject,agentName:e.agentName||y?.brand||`<username>`};if(y?.ticketReply)return{customer:y.ticketFrom||`Customer`,subject:y.ticketSubject,message:y.ticketBody||y.ticketSubject,draft:y.ticketReply,agentName:y.brand||`<username>`}},[y]),Se=e=>{b(e),v(`launchpad`),S(!0),w(!1),K(!0),U(0),G(null)},Ce=()=>{S(!1)},we=()=>{U(e=>e+1),K(!1),J(!0)};(0,u.useLayoutEffect)(()=>{if(!q)return;J(!1);let e=Y.current,t=X.current;if(!e||!t||N()){S(!1),K(!0),window.setTimeout(()=>w(!0),120);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();G({source:n,target:r}),S(!1)},[q]);let Te=(0,u.useCallback)(()=>{G(null),K(!0),window.setTimeout(()=>w(!0),180)},[]),$=(0,d.jsxs)(d.Fragment,{children:[p?(0,d.jsx)(fe,{defaultOpen:!1}):null,(0,d.jsx)(he,{children:(0,d.jsx)(g,{changes:a,showChanges:T,onToggle:D,backHref:i})})]});return _===`onboarding`?(0,d.jsxs)(s,{children:[(0,d.jsx)(P,{}),(0,d.jsx)(f,{}),(0,d.jsx)(de,{onComplete:Se,reviewCtaLabel:`Try your sample ticket`,enablePrototypeSkip:!0}),$]}):(0,d.jsxs)(s,{children:[(0,d.jsx)(P,{}),(0,d.jsx)(f,{}),(0,d.jsxs)(F,{"data-show-changes":T?`true`:`false`,children:[(0,d.jsx)(I,{children:(0,d.jsx)(ie,{currentProduct:B,onProductChange:e=>{ge(e),A(0),H(!1)}})}),(0,d.jsxs)(L,{children:[(0,d.jsxs)(R,{"aria-label":`Admin Center`,children:[(0,d.jsx)(re,{currentProduct:B,activeNavItem:k,setActiveNavItem:A,isSubnavExpanded:V,setIsSubnavExpanded:H}),B===`knowledge`&&V&&(0,d.jsx)(ae,{}),B===`ai-agents`&&V&&(0,d.jsx)(oe,{})]}),(0,d.jsx)(z,{id:`launchpad-main`,tabIndex:-1,children:(0,d.jsx)(ee,{dropInKey:ye,topSectionReady:be,firstSlotRef:X,dropInTaskId:j,welcomeActive:x,hideCopilot:!0,profile:y,taskList:c,useAuthoredTasks:!0,highlightTaskId:h||`ai-agent`,highlightVariant:C&&(!h||h===`ai-agent`)?e:null,guidanceAppearance:l,essentialsHeading:se(y?.brand),essentialsSubcopy:ce,initialModal:null,initialDone:m?h===j?[]:le:null,initialSelectedId:h,showChanges:T,changeLabels:O})}),_e?(0,d.jsx)(ue,{onClose:()=>ve(!1)}):null]}),!m&&x?(0,d.jsx)(ne,{onClose:Ce,onComplete:we,cardRef:Y,doneCard:Q,ticket:xe}):null,!m&&W?(0,d.jsx)(o,{source:W.source,target:W.target,onDone:Te,children:(0,d.jsx)(Q,{})}):null,$]})]})}export{B as t};