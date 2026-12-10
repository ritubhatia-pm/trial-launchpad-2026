import{a as e,f as t,r as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{a,i as ee,n as te,s as ne}from"./V7PostTrialLaunchpad-D9MbPSep.js";import{a as re,c as ie,o as ae,s as oe}from"./check-circle-fill-C_mYPkWg.js";import{t as se}from"./LaunchpadMainContent-kMdWzoay.js";import{t as o}from"./ThemeProvider-zZ9YyecT.js";import{i as ce,n as le,r as s,t as c}from"./figmaTasks-B9R_vG4b.js";import{t as ue}from"./AdminCopilotPanel-pmc_GFC8.js";import{t as l}from"./flora-BgPIpdj7.js";import{t as de}from"./OnboardingFlow-OpNqSn7J.js";var u=t(i(),1),d=r(),f=n`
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
`;function fe({changes:e=[],showChanges:t,onToggle:n,backHref:r=`../`}){return e.length?(0,d.jsxs)(p,{children:[(0,d.jsxs)(m,{children:[(0,d.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),`Highlight changes`]}),(0,d.jsx)(h,{href:r,children:`Back`})]}):(0,d.jsx)(p,{children:(0,d.jsx)(h,{href:r,children:`Back`})})}var g=e.aside`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1500;
  width: min(380px, calc(100vw - 32px));
  max-height: min(78vh, 640px);
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: rgba(20, 22, 21, 0.94);
  color: #f4f6f7;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow: hidden;
`,_=e.button`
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
`,v=e.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,y=e.span`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9aa3a7;
`,b=e.span`
  font-size: 13px;
  font-weight: 650;
  line-height: 1.3;
`,x=e.span`
  flex-shrink: 0;
  font-size: 12px;
  color: #c2c8cc;
`,S=e.div`
  padding: 0 14px 14px;
  overflow: auto;
  font-size: 12px;
  line-height: 1.45;
  color: #d8dcde;
`,C=e.section`
  margin-top: 12px;

  &:first-child {
    margin-top: 0;
  }
`,w=e.h3`
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #9aa3a7;
`,T=e.ul`
  margin: 0;
  padding: 0 0 0 16px;
`,E=e.li`
  margin: 0 0 4px;
`,D=e.code`
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: #f0f4f5;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  padding: 1px 5px;
`,O=e.pre`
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
`,k=a,A=k.sequence.pulseDelayMs+k.sequence.tipAfterPulseMs;function pe({defaultOpen:e=!0}){let[t,n]=(0,u.useState)(e);return(0,d.jsxs)(g,{"aria-label":`Developer implementation guidance for tip and pulse`,children:[(0,d.jsxs)(_,{type:`button`,"aria-expanded":t,onClick:()=>n(e=>!e),children:[(0,d.jsxs)(v,{children:[(0,d.jsx)(y,{children:`For engineers`}),(0,d.jsx)(b,{children:`Tip + pulse · production spec`})]}),(0,d.jsx)(x,{"aria-hidden":`true`,children:t?`▾`:`▸`})]}),t?(0,d.jsxs)(S,{children:[(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Component`}),(0,d.jsxs)(T,{children:[(0,d.jsxs)(E,{children:[`Use Flora `,(0,d.jsx)(D,{children:k.tooltip.component}),` from`,` `,(0,d.jsx)(D,{children:k.tooltip.importFrom}),` — not hover `,(0,d.jsx)(D,{children:`Tooltip`})]}),(0,d.jsxs)(E,{children:[`Figma: `,k.tooltip.figmaNode]}),(0,d.jsxs)(E,{children:[`Anchor to primary CTA (`,(0,d.jsx)(D,{children:`Test your AI agent`}),`) with`,` `,(0,d.jsx)(D,{children:`referenceElement`})]}),(0,d.jsxs)(E,{children:[`Placement `,(0,d.jsx)(D,{children:k.tooltip.placement}),` · left-align tip with CTA (no horizontal margin offset)`]}),(0,d.jsxs)(E,{children:[(0,d.jsxs)(D,{children:[`focusOnMount=`,`{false}`]}),` · transparent backdrop so CTA stays clickable`]})]})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Sequence`}),(0,d.jsxs)(T,{children:[(0,d.jsxs)(E,{children:[`t = `,(0,d.jsx)(D,{children:`0`}),` — Ask AI card open / Launchpad ready`]}),(0,d.jsxs)(E,{children:[`t = `,(0,d.jsxs)(D,{children:[k.sequence.pulseDelayMs,`ms`]}),` — start CTA dual-ring pulse`]}),(0,d.jsxs)(E,{children:[`t = `,(0,d.jsxs)(D,{children:[A,`ms`]}),` — show TooltipDialog (`,(0,d.jsxs)(D,{children:[`+`,k.sequence.tipAfterPulseMs,`ms`]}),` after pulse)`]}),(0,d.jsxs)(E,{children:[`Tip settle `,(0,d.jsxs)(D,{children:[k.tipEnter.settleMs,`ms`]}),`, then enter`,` `,(0,d.jsxs)(D,{children:[k.tipEnter.durationMs,`ms`]})]}),(0,d.jsxs)(E,{children:[`Auto-dismiss tip + pulse together after`,` `,(0,d.jsxs)(D,{children:[k.sequence.autoDismissMs,`ms`]}),` from tip show (if still open)`]})]})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Snippet`}),(0,d.jsx)(O,{children:`import { TooltipDialog } from "${k.tooltip.importFrom}";

<TooltipDialog
  referenceElement={ctaRef.current}
  placement="${k.tooltip.placement}"
  hasArrow
  focusOnMount={false}
  restoreFocus={false}
  onClose={dismiss}
>
  <TooltipDialog.Title>${k.tooltip.title}</TooltipDialog.Title>
  <TooltipDialog.Body>${k.tooltip.body}</TooltipDialog.Body>
  <TooltipDialog.Close aria-label="Dismiss guidance" />
</TooltipDialog>`}),(0,d.jsxs)(T,{children:[(0,d.jsxs)(E,{children:[`Visual: bg `,(0,d.jsx)(D,{children:k.tooltip.bg}),`, fg `,(0,d.jsx)(D,{children:k.tooltip.fg}),`, radius`,` `,(0,d.jsxs)(D,{children:[k.tooltip.radiusPx,`px`]}),`, pad `,(0,d.jsxs)(D,{children:[k.tooltip.paddingPx,`px`]}),`, width `,(0,d.jsxs)(D,{children:[k.tooltip.widthPx,`px`]})]}),(0,d.jsxs)(E,{children:[`Shadow: `,(0,d.jsx)(D,{children:k.tooltip.shadow})]})]})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`CTA pulse`}),(0,d.jsxs)(T,{children:[(0,d.jsxs)(E,{children:[k.pulse.figmaNode,` · cycle `,(0,d.jsxs)(D,{children:[k.pulse.cycleMs,`ms`]}),` ·`,` `,(0,d.jsx)(D,{children:k.pulse.easing})]}),(0,d.jsxs)(E,{children:[`Dual ring peak `,(0,d.jsxs)(D,{children:[k.pulse.ringPeakPx,`px`]}),` /`,` `,(0,d.jsxs)(D,{children:[k.pulse.glowPeakPx,`px`]}),` — no button scale`]}),(0,d.jsx)(E,{children:`Keep overflow visible on open card so the top ring is not clipped`}),(0,d.jsx)(E,{children:`Card itself stays still — no scale / padding jump when pulse arms`})]})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Open card layout`}),(0,d.jsxs)(T,{children:[(0,d.jsxs)(E,{children:[k.openCard.figmaNode,` · pad `,(0,d.jsx)(D,{children:k.openCard.padding}),` · gap`,` `,(0,d.jsxs)(D,{children:[k.openCard.sectionGapPx,`px`]})]}),(0,d.jsxs)(E,{children:[`Actions / Mark as done indent `,(0,d.jsxs)(D,{children:[k.openCard.actionsIndentPx,`px`]}),` · CTA gap `,(0,d.jsxs)(D,{children:[k.openCard.actionsGapPx,`px`]})]}),(0,d.jsxs)(E,{children:[`Fill `,(0,d.jsx)(D,{children:k.openCard.fill}),` (blue/100)`]}),(0,d.jsxs)(E,{children:[`CTA labels single-line (`,(0,d.jsx)(D,{children:`white-space: nowrap`}),`,`,` `,(0,d.jsx)(D,{children:`flex-shrink: 0`}),`)`]})]})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Tip enter motion`}),(0,d.jsxs)(T,{children:[(0,d.jsxs)(E,{children:[`After mount, wait `,(0,d.jsxs)(D,{children:[k.tipEnter.settleMs,`ms`]}),` for Floating UI placement`]}),(0,d.jsxs)(E,{children:[`Opacity `,k.tipEnter.fromOpacity,`→1 · translateY`,` `,(0,d.jsxs)(D,{children:[k.tipEnter.fromTranslateYPx,`px`]}),`→0 ·`,` `,(0,d.jsxs)(D,{children:[k.tipEnter.durationMs,`ms`]})]}),(0,d.jsx)(E,{children:`Do not scale the dialog — it fights the Flora nubbin`}),(0,d.jsx)(E,{children:`Animate the dialog node only, never the Floating UI wrapper`})]})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Dismiss`}),(0,d.jsx)(T,{children:k.dismiss.map(e=>(0,d.jsx)(E,{children:e},e))})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Reduced motion`}),(0,d.jsx)(T,{children:(0,d.jsx)(E,{children:k.a11y.reducedMotion})})]}),(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{children:`Source of truth`}),(0,d.jsxs)(T,{children:[(0,d.jsx)(E,{children:(0,d.jsx)(D,{children:`src/v13/engagement/guidanceMotion.js`})}),(0,d.jsx)(E,{children:(0,d.jsx)(D,{children:`src/v10/RecommendedTaskGuidance.jsx`})}),(0,d.jsxs)(E,{children:[`Timing wired in `,(0,d.jsx)(D,{children:`src/v10/V7Launchpad.jsx`})]})]})]})]}):null]})}var j=`sample-ticket`;function me(){try{return new URLSearchParams(window.location.search).get(`changes`)===`1`}catch{return!1}}function he(){try{let e=new URLSearchParams(window.location.search).get(`open`);return e&&c.some(t=>t.id===e)?e:null}catch{return null}}function M(e){try{let t=new URL(window.location.href);e?t.searchParams.set(`changes`,`1`):t.searchParams.delete(`changes`),window.history.replaceState({},``,t)}catch{}}function N(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var P=n`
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
`,ge=e.main`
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
`,_e=e.div`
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
`;function z({highlightVariant:e=`pulse`,label:t=`V13 · Pulse`,summary:n=`Reply + Solved → checked-task drop-in → pulse on remaining essentials.`,mode:r=`flow`,backHref:i=`../`,changes:a=[],guidanceAppearance:l=null,showGuidanceSpec:p=!1}){let m=r===`launchpad`,h=(0,u.useMemo)(()=>he(),[]),[g,_]=(0,u.useState)(m?`launchpad`:`onboarding`),[v,y]=(0,u.useState)(null),[b,x]=(0,u.useState)(!1),[S,C]=(0,u.useState)(m),[w,T]=(0,u.useState)(me),E=(0,u.useCallback)(e=>{T(e),M(e)},[]),D=(0,u.useMemo)(()=>{let e={};return a.forEach(t=>{t.target&&(e[t.target]=t.title)}),e},[a]),[O,k]=(0,u.useState)(0),[A,z]=(0,u.useState)(`admin-center`),[B,V]=(0,u.useState)(!1),[ve,ye]=(0,u.useState)(!p),[be,H]=(0,u.useState)(0),[U,W]=(0,u.useState)(null),[xe,G]=(0,u.useState)(!0),[K,q]=(0,u.useState)(!1),J=(0,u.useRef)(null),Y=(0,u.useRef)(null),X=(0,u.useMemo)(()=>c.find(e=>e.id===j),[]),Z=(0,u.useCallback)(()=>(0,d.jsx)(te,{task:X}),[X]),Se=(0,u.useMemo)(()=>{let e=v?.launchpad?.ticket||v?.ticket||null;if(e)return{...e,subject:e.subject||v?.ticketSubject,agentName:e.agentName||v?.brand||`<username>`};if(v?.ticketReply)return{customer:v.ticketFrom||`Customer`,subject:v.ticketSubject,message:v.ticketBody||v.ticketSubject,draft:v.ticketReply,agentName:v.brand||`<username>`}},[v]),Ce=e=>{y(e),_(`launchpad`),x(!0),C(!1),G(!0),H(0),W(null)},we=()=>{x(!1)},Q=()=>{H(e=>e+1),G(!1),q(!0)};(0,u.useLayoutEffect)(()=>{if(!K)return;q(!1);let e=J.current,t=Y.current;if(!e||!t||N()){x(!1),G(!0),window.setTimeout(()=>C(!0),120);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();W({source:n,target:r}),x(!1)},[K]);let Te=(0,u.useCallback)(()=>{W(null),G(!0),window.setTimeout(()=>C(!0),180)},[]),$=(0,d.jsxs)(d.Fragment,{children:[p?(0,d.jsx)(pe,{defaultOpen:!0}):null,(0,d.jsx)(_e,{children:(0,d.jsx)(fe,{changes:a,showChanges:w,onToggle:E,backHref:i})})]});return g===`onboarding`?(0,d.jsxs)(o,{children:[(0,d.jsx)(P,{}),(0,d.jsx)(f,{}),(0,d.jsx)(de,{onComplete:Ce,reviewCtaLabel:`Try your sample ticket`,enablePrototypeSkip:!0}),$]}):(0,d.jsxs)(o,{children:[(0,d.jsx)(P,{}),(0,d.jsx)(f,{}),(0,d.jsxs)(F,{"data-show-changes":w?`true`:`false`,children:[(0,d.jsx)(I,{children:(0,d.jsx)(ie,{currentProduct:A,onProductChange:e=>{z(e),k(0),V(!1)}})}),(0,d.jsxs)(L,{children:[(0,d.jsxs)(R,{"aria-label":`Admin Center`,children:[(0,d.jsx)(re,{currentProduct:A,activeNavItem:O,setActiveNavItem:k,isSubnavExpanded:B,setIsSubnavExpanded:V}),A===`knowledge`&&B&&(0,d.jsx)(ae,{}),A===`ai-agents`&&B&&(0,d.jsx)(oe,{})]}),(0,d.jsx)(ge,{id:`launchpad-main`,tabIndex:-1,children:(0,d.jsx)(ee,{dropInKey:be,topSectionReady:xe,firstSlotRef:Y,dropInTaskId:j,welcomeActive:b,hideCopilot:!0,profile:v,taskList:c,useAuthoredTasks:!0,highlightTaskId:h||`ai-agent`,highlightVariant:S&&(!h||h===`ai-agent`)?e:null,guidanceAppearance:l,essentialsHeading:ce(v?.brand),essentialsSubcopy:le,initialModal:null,initialDone:m?h===j?[]:s:null,initialSelectedId:h,showChanges:w,changeLabels:D})}),ve?(0,d.jsx)(ue,{onClose:()=>ye(!1)}):null]}),!m&&b?(0,d.jsx)(ne,{onClose:we,onComplete:Q,cardRef:J,doneCard:Z,ticket:Se}):null,!m&&U?(0,d.jsx)(se,{source:U.source,target:U.target,onDone:Te,children:(0,d.jsx)(Z,{})}):null,$]})]})}export{z as t};