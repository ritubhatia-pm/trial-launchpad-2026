import{a as e,c as t,d as n,i as r,l as i,n as a,r as o,t as s}from"./jsx-runtime-DnFORT_7.js";import{t as c}from"./src-CNyK9DRa.js";import{h as l,m as u}from"./StyledBaseIcon-q87OpsiM.js";import{t as d}from"./ThemeProvider-80aQt4-E.js";import{a as f,c as ee,o as te,s as ne,t as p}from"./check-circle-fill-DTZl2hL9.js";import{J as m,Y as h,t as re}from"./LaunchpadMainContent-Dbx1w1Ye.js";import{t as g}from"./trial-welcome-hero-BCnuSsLZ.js";import{o as ie}from"./prototypeCatalog-BOLbTsZ_.js";import{t as _}from"./PrototypeToolsGate-D1NxwRvH.js";import{t as v}from"./zendesk-stroke-CHjn8H-Y.js";import{n as y,r as b,t as ae}from"./sparkle-stroke-_f2EPtfB.js";import{a as oe,i as se,r as ce,t as le}from"./V7PostTrialLaunchpad-CvI6vPOi.js";var x=n(i(),1),S=n(t(),1),C=c();function w(e){return e.split(/\s+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function T(e=``){let t=String(e).trim();if(!t)return`example.com`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./i,``)}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]||`example.com`}}function E(e){let t=(e.split(`.`)[0]||`your business`).replace(/[-_]+/g,` `);if(/coffee/i.test(t)&&!/\s/.test(t)){let e=t.replace(/coffee/i,``);return e.toLowerCase().endsWith(`s`)?`${w(e.slice(0,-1))}'s Coffee`:`${w(e)} Coffee`}return w(t)}function D(e){let t=e.match(/^(.+?)(?:'s|’s)\b/);if(t)return t[1];let n=e.split(/\s+/)[0];return n&&n.length>1&&n.toLowerCase()!==`the`?n:`there`}function O(e){let t=T(e),n=E(t),r=D(n),i=/coffee|cafe|roast|espresso/i.test(t+n),a=i||/shop|store|retail|wear|fashion/i.test(t),o=`Welcome to ${n}`,s=i?`${n} helps neighborhood shops serve great drinks with less wait. We handle orders, memberships, and everyday questions so your team can stay on the floor.`:`${n} is ready to help customers get answers fast. We pulled the essentials from ${t} so your trial starts with content that matches what you do.`,c=i?[{title:`Return & exchange policy`,sub:`Just drafted`},{title:`Shipping times & regions`,sub:`Just drafted`},{title:`Store hours & locations`,sub:`Just drafted`}]:[{title:`About ${n}`,sub:`Just drafted`},{title:`Getting started with support`,sub:`Just drafted`},{title:`Contact & hours`,sub:`Just drafted`}],l=a?`Where is my order #4821?`:`Question about ${n}`,u=a?`Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`:`Thanks for reaching out! Here's what I found, and next steps if you still need help.`,d=a?[`Answer product questions`,`Help with orders`,`Escalate to a human`]:[`Answer common questions`,`Point people to the right help`,`Escalate to a human`],f=a?[`Do you accept used returns?`,`How do I start an exchange?`]:[`What does ${n} help with?`,`How do I contact support?`],ee=[{short:`Overview`,visual:`overview`,chat:`Drafting a welcome overview for ${n} from ${t} — so customers land on something that sounds like you.`,done:`Overview article drafted`,why:`Gives new visitors a clear starting point`},{short:`Knowledge`,visual:`articles`,chat:a?`Adding draft articles for returns, hours, and how-tos — the questions ${n} hears most.`:`Adding draft help articles from ${t} so answers are ready before the first ticket.`,done:`Knowledge drafts ready`,why:`AI and agents can answer from your content`},{short:`Ticket`,visual:`ticket`,chat:a?`Setting up a sample order ticket so you can see how replies look for ${n}.`:`Setting up a sample support ticket so you can see how replies look for ${n}.`,done:`First ticket experience ready`,why:`Shows how a real conversation starts`},{short:`AI agent`,visual:`agent`,chat:`Configuring an AI agent grounded in knowledge from ${n} — ready to try with a real question.`,done:`AI agent configured`,why:`Handles easy questions so your team can focus`}];return{host:t,brand:n,userName:r,overviewTitle:o,overviewBody:s,articles:c,ticketSubject:l,ticketReply:u,ticketFrom:`From Maya · just now`,agentName:`${n} Assistant`,agentSub:`Friendly · grounded in your knowledge`,agentGreeting:`Hi there. Got a question about ${n}? I'm here to help.`,intents:d,sources:[t,`Help center`],suggestedQuestions:f,setupBeats:ee,valueHeader:`Ready so far`,valueSub:`For ${n}`}}var k=s(),A=l,j={titleFg:`#2f3941`,bodyFg:`#68737d`,border:`#d8dcde`,subtleBorder:`#eae9e8`,canvas:`#dfe8f4`,canvasDone:`#e8f0d8`,headerBg:`#2f3130`,success:`#037f52`,successBg:`#eef8f1`,chipBg:`#f3f6fb`,link:`#1f73b7`,accent:`#8d59b1`,ticketBg:`#f8f9f9`,agentDark:`#16140c`},M=`cubic-bezier(0.16, 1, 0.3, 1)`,N=`cubic-bezier(0.34, 1.4, 0.64, 1)`,P=e.aside`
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
    ${({$done:e})=>e?j.canvasDone:j.canvas};
  transition: background-color 420ms ${M};
`,F=e.div`
  position: relative;
  flex: 1;
  min-height: 0;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 720px) {
    padding: 12px;
  }
`,ue=a`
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
`,de=a`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`,fe=a`
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`,pe=a`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,I=a`
  0% { transform: scale(0.4); opacity: 0; }
  70% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`,L=e.div`
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: ${A.white};
  border: 1px solid ${j.border};
  border-radius: 16px;
  box-shadow: 0 18px 32px rgba(12, 12, 13, 0.14);
  overflow: hidden;
  animation: ${ue} 0.5s ${M} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,R=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 44px;
  padding: 0 14px;
  background: ${j.headerBg};
  color: ${A.white};
`,z=e.span`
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
`,B=e.span`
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
`,V=e.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #5dce8f;
  box-shadow: 0 0 0 3px rgba(93, 206, 143, 0.25);
`,H=e.div`
  flex: 1;
  min-height: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
`,me=e.h3`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  color: ${j.titleFg};
  letter-spacing: -0.2px;
`,he=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ge=e.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: ${j.chipBg};
  color: ${j.link};
  font-size: 12px;
  font-weight: 600;
  opacity: ${({$on:e})=>+!!e};
  transform: translateY(${({$on:e})=>e?0:4}px);
  transition: opacity 320ms ${M}, transform 320ms ${M};
`,U=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: ${j.bodyFg};
  max-width: 52ch;
`,W=e.span`
  display: inline-block;
  width: 1.5px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: ${j.link};
  animation: ${de} 0.9s step-end infinite;
`,G=e.div`
  height: 12px;
  border-radius: 4px;
  width: ${({$w:e})=>e||`100%`};
  background: linear-gradient(90deg, #eef0f2 25%, #f7f8f9 50%, #eef0f2 75%);
  background-size: 200% 100%;
  animation: ${fe} 1.2s linear infinite;
`,K=e.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border: 1px solid ${j.subtleBorder};
  border-radius: 10px;
  background: ${A.white};
  animation: ${pe} 0.4s ${M} both;
  animation-delay: ${({$delay:e=0})=>e}ms;
`,q=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: ${({$done:e})=>e?j.successBg:j.chipBg};
  color: ${({$done:e})=>e?j.success:j.titleFg};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
    ${({$done:e})=>e&&r`
        animation: ${I} 0.42s ${N} both;
      `}
  }
`,J=e.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Y=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: ${j.titleFg};
`,X=e.span`
  font-size: 12px;
  line-height: 16px;
  color: ${j.bodyFg};
`,_e=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`,ve=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border-radius: 10px;
  background: ${j.ticketBg};
  border: 1px solid ${j.subtleBorder};
`,ye=e.span`
  font-size: 15px;
  font-weight: 600;
  color: ${j.titleFg};
`,be=e.span`
  font-size: 12px;
  color: ${j.bodyFg};
`,xe=e.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid ${j.border};
  border-radius: 10px;
  background: ${A.white};
`,Se=e.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${j.accent};

  svg {
    width: 14px;
    height: 14px;
  }
`,Ce=e.div`
  display: flex;
  align-items: center;
  gap: 14px;
`,we=e.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${j.agentDark};
  color: ${A.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 22px;
    height: 22px;
  }
`,Te=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Ee=e.ul`
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,De=e.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  color: ${({$on:e})=>e?j.titleFg:j.bodyFg};
  opacity: ${({$visible:e})=>e?1:.35};
  transition: opacity 280ms ${M}, color 280ms ${M};
`,Oe=e.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1.5px solid ${({$on:e})=>e?j.success:j.border};
  background: ${({$on:e})=>e?j.successBg:`transparent`};
  color: ${j.success};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 11px;
    height: 11px;
    animation: ${({$on:e})=>e?I:`none`} 0.4s ${N} both;
  }
`;function ke(e,t,n){let[r,i]=(0,x.useState)(``);return(0,x.useEffect)(()=>{if(!t){i(``);return}if(typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){i(e);return}i(``);let r=performance.now(),a,o=t=>{let s=Math.min(1,(t-r)/n),c=Math.floor(s*e.length);i(e.slice(0,c)),s<1&&(a=requestAnimationFrame(o))};return a=requestAnimationFrame(o),()=>cancelAnimationFrame(a)},[t,e,n]),r}function Ae({profile:e,active:t,durationMs:n}){let[r,i]=(0,x.useState)(!1),a=ke(e.overviewBody,t,Math.max(1200,n*.7));return(0,x.useEffect)(()=>{if(!t){i(!1);return}let e=setTimeout(()=>i(!0),280);return()=>clearTimeout(e)},[t]),(0,k.jsxs)(L,{children:[(0,k.jsxs)(R,{children:[(0,k.jsxs)(z,{children:[(0,k.jsx)(h,{"aria-hidden":`true`}),`Overview article`]}),(0,k.jsxs)(B,{children:[(0,k.jsx)(V,{"aria-hidden":`true`}),`Writing now`]})]}),(0,k.jsxs)(H,{children:[(0,k.jsx)(me,{children:e.overviewTitle}),(0,k.jsx)(he,{children:e.sources.map(e=>(0,k.jsx)(ge,{$on:r,children:e},e))}),a?(0,k.jsxs)(U,{children:[a,a.length<e.overviewBody.length?(0,k.jsx)(W,{"aria-hidden":`true`}):null]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(G,{$w:`100%`}),(0,k.jsx)(G,{$w:`92%`}),(0,k.jsx)(G,{$w:`78%`}),(0,k.jsx)(G,{$w:`64%`})]})]})]})}function je({profile:e,active:t,durationMs:n}){let[r,i]=(0,x.useState)(0),a=e.articles;return(0,x.useEffect)(()=>{if(!t){i(0);return}let e=a.map((e,t)=>setTimeout(()=>i(t+1),Math.round((t+1)/a.length*n*.85)));return()=>e.forEach(clearTimeout)},[t,n,a]),(0,k.jsxs)(L,{children:[(0,k.jsxs)(R,{children:[(0,k.jsxs)(z,{children:[(0,k.jsx)(b,{"aria-hidden":`true`}),`Knowledge`]}),(0,k.jsxs)(B,{children:[(0,k.jsx)(V,{"aria-hidden":`true`}),`Publishing`]})]}),(0,k.jsxs)(H,{children:[a.slice(0,r).map(e=>(0,k.jsxs)(K,{$delay:40,children:[(0,k.jsx)(q,{$done:!0,children:(0,k.jsx)(p,{"aria-hidden":`true`})}),(0,k.jsxs)(J,{children:[(0,k.jsx)(Y,{children:e.title}),(0,k.jsx)(X,{children:e.sub})]})]},e.title)),r<a.length?(0,k.jsxs)(K,{$delay:0,style:{opacity:.55},children:[(0,k.jsx)(q,{children:(0,k.jsx)(b,{"aria-hidden":`true`})}),(0,k.jsxs)(J,{children:[(0,k.jsx)(G,{$w:`70%`}),(0,k.jsx)(G,{$w:`48%`})]})]}):null]})]})}function Me({profile:e,active:t,durationMs:n}){let r=ke(e.ticketReply,t,Math.max(1200,n*.75));return(0,k.jsxs)(L,{children:[(0,k.jsxs)(R,{children:[(0,k.jsxs)(z,{children:[(0,k.jsx)(m,{"aria-hidden":`true`}),`First ticket`]}),(0,k.jsxs)(B,{children:[(0,k.jsx)(V,{"aria-hidden":`true`}),`Customizing`]})]}),(0,k.jsx)(H,{children:(0,k.jsxs)(_e,{children:[(0,k.jsxs)(ve,{children:[(0,k.jsx)(ye,{children:e.ticketSubject}),(0,k.jsx)(be,{children:e.ticketFrom})]}),(0,k.jsxs)(xe,{children:[(0,k.jsxs)(Se,{children:[(0,k.jsx)(ae,{"aria-hidden":`true`}),`Suggested reply`]}),r?(0,k.jsxs)(U,{children:[r,r.length<e.ticketReply.length?(0,k.jsx)(W,{"aria-hidden":`true`}):null]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(G,{$w:`100%`}),(0,k.jsx)(G,{$w:`88%`}),(0,k.jsx)(G,{$w:`64%`})]})]})]})})]})}function Ne({profile:e,active:t,durationMs:n}){let[r,i]=(0,x.useState)(0),a=e.intents;return(0,x.useEffect)(()=>{if(!t){i(0);return}let e=a.map((e,t)=>setTimeout(()=>i(t+1),Math.round((t+1)/a.length*n*.85)));return()=>e.forEach(clearTimeout)},[t,n,a]),(0,k.jsxs)(L,{children:[(0,k.jsxs)(R,{children:[(0,k.jsxs)(z,{children:[(0,k.jsx)(y,{"aria-hidden":`true`}),`AI agent`]}),(0,k.jsxs)(B,{children:[(0,k.jsx)(V,{"aria-hidden":`true`}),`Configuring`]})]}),(0,k.jsxs)(H,{children:[(0,k.jsxs)(Ce,{children:[(0,k.jsx)(we,{"aria-hidden":`true`,children:(0,k.jsx)(y,{})}),(0,k.jsxs)(Te,{children:[(0,k.jsx)(Y,{children:e.agentName}),(0,k.jsx)(X,{children:`Friendly · ready to help`})]})]}),(0,k.jsx)(Ee,{children:a.map((e,t)=>{let n=t<r;return(0,k.jsxs)(De,{$on:n,$visible:!0,children:[(0,k.jsx)(Oe,{$on:n,"aria-hidden":`true`,children:n?(0,k.jsx)(p,{}):null}),e]},e)})})]})]})}function Pe({beatIndex:e=0,profile:t,active:n=!0,durationMs:r=3e3}){return e===0?(0,k.jsx)(Ae,{profile:t,active:n,durationMs:r}):e===1?(0,k.jsx)(je,{profile:t,active:n,durationMs:r}):e===2?(0,k.jsx)(Me,{profile:t,active:n,durationMs:r}):(0,k.jsx)(Ne,{profile:t,active:n,durationMs:r})}function Fe({activeIndex:e=-1,statuses:t=[],durationMs:n=3e3,websiteUrl:r=`joescoffee.com`}){let i=(0,x.useMemo)(()=>O(r),[r]),a=e>=0?t[e]:`hidden`,o=a===`done`;return(0,k.jsx)(P,{$done:o,"aria-label":`Work being created for ${i.brand}`,children:(0,k.jsx)(F,{children:e>=0?(0,k.jsx)(Pe,{beatIndex:e,profile:i,active:a===`loading`||o,durationMs:n}):(0,k.jsx)(`div`,{})})})}var Z=l,Q={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,chatBubbleBg:`#f3f4f4`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},$={normal:{initialDelay:400,revealStagger:3800,spin:3200,hold:900},reduced:{initialDelay:20,revealStagger:70,spin:90,hold:150}},Ie=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,Le=a`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Re=a`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ze=e.div`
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
  animation: ${Ie} 0.24s ease-out both;

  @media (max-width: 860px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Be=e.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Z.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Le} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ve=e.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,He=e.div`
  display: flex;
  flex-shrink: 0;
  padding: 28px 40px 0;

  @media (max-width: 480px) {
    padding: 20px 20px 0;
  }
`,Ue=e.div`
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
`,We=e.span`
  display: inline-flex;
  color: ${Q.logoFg};

  svg {
    width: 45px;
    height: 45px;
  }
`,Ge=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,Ke=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Q.titleFg};
`,qe=e.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Q.descFg};
`,Je=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,Ye=e.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Q.labelFg};
`,Xe=e.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: ${Q.descFg};
`,Ze=e.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${Q.inputBorder};
  border-radius: 4px;
  background: ${Z.white};
  color: ${Q.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${Q.placeholderFg};
  }

  &:hover {
    border-color: #c2c8cc;
  }

  &:focus {
    border-color: ${Q.inputFocusBorder};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }
`,Qe=e.button`
  align-self: flex-start;
  margin-top: 4px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${Q.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,$e=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${Q.footerBorder};
`,et=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${Q.linkFg};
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
`,tt=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${Q.emphasis};
  color: ${Z.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background: #1f2120;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,nt=e.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 52%;
  min-width: 0;
  padding: 30px;
  background: ${Q.heroGradient};

  @media (max-width: 860px) {
    display: none;
  }
`,rt=e.div`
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
`,it=e(rt)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,at=e.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,ot=e.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1100px;
  min-height: 580px;
  max-height: min(820px, calc(100dvh - 40px));
  box-sizing: border-box;
  background: ${Z.white};
  border-radius: 16px;
  box-shadow: 0 24px 40px rgba(10, 13, 14, 0.18);
  overflow: hidden;
  animation: ${({$exiting:e})=>e?`none`:r`${Le} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both`};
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
`,st=e.header`
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px 10px;
  border-bottom: 1px solid ${Q.footerBorder};
  background: ${Z.white};
`,ct=e.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
`,lt=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ut=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${Q.titleFg};
`,dt=e.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`,ft=e.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: #eef5fb;
  color: ${Q.linkFg};
  font-size: 12px;
  font-weight: 600;
`,pt=e.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: 99px;
  background: #f3f4f4;
  color: ${Q.titleFg};
  font-size: 12px;
  font-weight: 600;
`,mt=e.div`
  flex-shrink: 0;
  display: flex;
  gap: 5px;
  padding: 0 20px 12px;
`,ht=e.span`
  flex: 1;
  height: 3px;
  border-radius: 99px;
  background: ${({$state:e})=>e===`done`||e===`loading`?Q.successFg:`#e8eaec`};
  opacity: ${({$state:e})=>e===`loading`?.55:1};
  transition: background-color 280ms ease, opacity 280ms ease;
`,gt=e.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(240px, 0.9fr) minmax(0, 1.4fr);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(220px, 1fr);
  }
`,_t=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  padding: 16px 16px 20px 20px;
  border-right: 1px solid ${Q.footerBorder};
  overflow-y: auto;
  background: #fafafa;

  @media (max-width: 860px) {
    border-right: none;
    border-bottom: 1px solid ${Q.footerBorder};
    max-height: 200px;
    padding: 12px 16px;
  }
`,vt=e.div`
  min-height: 0;
  display: flex;
  flex-direction: column;
`,yt=e.p`
  margin: 0 0 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${Q.descFg};
`,bt=e.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  animation: ${Re} 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xt=e.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 99px;
  background: #eef8f1;
  color: ${Q.successFg};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;

  svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }
`;function St({onComplete:e,websiteUrl:t}){let n=(0,x.useMemo)(()=>O(t),[t]),r=n.setupBeats,[i,a]=(0,x.useState)(()=>r.map(()=>`hidden`)),[o,s]=(0,x.useState)(!1),c=(0,x.useRef)(e),l=(0,x.useRef)(null);(0,x.useEffect)(()=>{c.current=e}),(0,x.useEffect)(()=>{l.current?.scrollIntoView({behavior:`smooth`,block:`end`})},[i]),(0,x.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:n,revealStagger:i,spin:o,hold:l}=e?$.reduced:$.normal;a(r.map(()=>`hidden`));let u=[];r.forEach((e,t)=>{let r=n+t*i;u.push(setTimeout(()=>{a(e=>{let n=[...e];return n[t]=`loading`,n})},r)),u.push(setTimeout(()=>{a(e=>{let n=[...e];return n[t]=`done`,n})},r+o))});let d=n+(r.length-1)*i+o,f=e?0:l;return u.push(setTimeout(()=>{s(!0)},d)),u.push(setTimeout(()=>{c.current?.(t)},d+f)),()=>u.forEach(clearTimeout)},[r,t]);let u=i.reduce((e,t,n)=>t===`hidden`?e:n,-1),d=Math.max(1,u+1);return(0,k.jsxs)(ot,{role:`dialog`,"aria-labelledby":`trial-setup-title`,"aria-busy":`true`,$exiting:o,children:[(0,k.jsxs)(st,{children:[(0,k.jsxs)(ct,{children:[(0,k.jsx)(We,{"aria-hidden":`true`,children:(0,k.jsx)(v,{})}),(0,k.jsxs)(lt,{children:[(0,k.jsxs)(ut,{id:`trial-setup-title`,children:[`Building a trial for `,n.brand]}),(0,k.jsx)(dt,{children:(0,k.jsx)(ft,{children:n.host})})]})]}),(0,k.jsxs)(pt,{"aria-label":`Step ${d} of ${r.length}`,children:[d,` of `,r.length]})]}),(0,k.jsx)(mt,{"aria-hidden":`true`,children:r.map((e,t)=>(0,k.jsx)(ht,{$state:i[t]},e.short))}),(0,k.jsxs)(gt,{children:[(0,k.jsxs)(_t,{"aria-live":`polite`,"aria-relevant":`additions`,children:[(0,k.jsx)(yt,{children:`Setup conversation`}),r.map((e,t)=>i[t]===`done`?(0,k.jsx)(bt,{children:(0,k.jsxs)(xt,{children:[(0,k.jsx)(p,{"aria-hidden":`true`}),e.done]})},e.short):null),(0,k.jsx)(`div`,{ref:l})]}),(0,k.jsx)(vt,{children:(0,k.jsx)(Fe,{activeIndex:u,statuses:i,durationMs:$.normal.spin,websiteUrl:t})})]})]})}function Ct({url:e,setUrl:t,profile:n,onConfirm:r,onSkip:i}){let a=n.userName===`there`?null:n.userName;return(0,k.jsxs)(Be,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,k.jsxs)(Ve,{children:[(0,k.jsx)(He,{children:(0,k.jsx)(We,{"aria-hidden":`true`,children:(0,k.jsx)(v,{})})}),(0,k.jsxs)(Ue,{children:[(0,k.jsxs)(Ge,{children:[(0,k.jsx)(Ke,{id:`trial-welcome-title`,children:a?`Hi ${a} — let's set up your trial`:`Let's set up your trial`}),(0,k.jsx)(it,{children:(0,k.jsx)(at,{src:g,alt:`Two people smiling while looking at a phone together`})}),(0,k.jsxs)(qe,{children:[`Confirm your website and we’ll tailor knowledge, tickets, and an AI agent to `,n.brand,`.`]})]}),(0,k.jsxs)(Je,{children:[(0,k.jsx)(Ye,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,k.jsx)(Ze,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:e,onChange:e=>t(e.target.value),onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),e.trim()&&r())},autoFocus:!0}),(0,k.jsx)(Xe,{children:`Setup uses this site to draft content that matches what you do.`}),(0,k.jsx)(Qe,{type:`button`,children:`Add content manually`})]})]}),(0,k.jsxs)($e,{children:[(0,k.jsx)(et,{type:`button`,onClick:i,children:`Skip`}),(0,k.jsx)(tt,{type:`button`,onClick:r,disabled:!e.trim(),children:`Next`})]})]}),(0,k.jsx)(nt,{children:(0,k.jsx)(rt,{children:(0,k.jsx)(at,{src:g,alt:`Two people smiling while looking at a phone together`})})})]})}function wt({onComplete:e,onSkip:t}){let[n,r]=(0,x.useState)(`joescoffee.com`),[i,a]=(0,x.useState)(`welcome`),o=(0,x.useMemo)(()=>O(n),[n]);return i===`setup`?(0,S.createPortal)((0,k.jsx)(ze,{children:(0,k.jsx)(St,{onComplete:e,websiteUrl:n})}),document.body):(0,S.createPortal)((0,k.jsx)(ze,{children:(0,k.jsx)(Ct,{url:n,setUrl:r,profile:o,onConfirm:()=>{n.trim()&&a(`setup`)},onSkip:t})}),document.body)}var Tt={...u,borderRadii:{...u.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Et(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Dt=o`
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
`,Ot=e.a`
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
`,kt=e.div`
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
`,At=e.header`
  flex-shrink: 0;
  max-width: 100%;
`,jt=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`,Mt=e.nav`
  display: flex;
  flex-shrink: 0;
`,Nt=e.main`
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
`;function Pt(){let e=new URLSearchParams(window.location.search).get(`modal`),[t,n]=(0,x.useState)(0),[r,i]=(0,x.useState)(`admin-center`),[a,o]=(0,x.useState)(!1),[s,c]=ie(e===`ask-agent`?`launchpad`:`welcome`),[l,u]=(0,x.useState)(0),[p,m]=(0,x.useState)(!1),[h,g]=(0,x.useState)(`joescoffee.com`),[_,v]=(0,x.useState)(0),[y,b]=(0,x.useState)(null),[ae,S]=(0,x.useState)(!0),[C,w]=(0,x.useState)(!1),T=(0,x.useRef)(null),E=(0,x.useRef)(null),D=O(h),A=e=>{i(e),n(0),o(!1)},j=()=>{m(!1),c(`launchpad`),u(e=>e+1)},M=e=>{typeof e==`string`&&e.trim()&&g(e.trim()),c(`launchpad`),m(!0)},N=()=>{m(!1)},P=()=>{v(e=>e+1),S(!1),w(!0)};(0,x.useLayoutEffect)(()=>{if(!C)return;w(!1);let e=T.current,t=E.current;if(!e||!t||Et()){m(!1),S(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();b({source:n,target:r}),m(!1)},[C]);let F=(0,x.useCallback)(()=>{b(null),S(!0)},[]);return(0,k.jsxs)(d,{theme:Tt,children:[(0,k.jsx)(Dt,{}),(0,k.jsxs)(kt,{children:[(0,k.jsx)(Ot,{href:`#launchpad-main`,children:`Skip to launchpad`}),(0,k.jsx)(At,{children:(0,k.jsx)(ee,{currentProduct:r,onProductChange:A})}),(0,k.jsxs)(jt,{children:[(0,k.jsxs)(Mt,{"aria-label":`Admin Center`,children:[(0,k.jsx)(f,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,k.jsx)(te,{}),r===`ai-agents`&&a&&(0,k.jsx)(ne,{})]}),(0,k.jsx)(Nt,{id:`launchpad-main`,tabIndex:-1,children:(()=>{switch(s){case`welcome`:return(0,k.jsx)(wt,{onComplete:M,onSkip:j},l);case`post-trial`:return(0,k.jsx)(le,{},l);default:return(0,k.jsx)(se,{dropInKey:_,topSectionReady:ae,firstSlotRef:E,welcomeActive:p,initialModal:e},l)}})()})]}),p&&(0,k.jsx)(oe,{onClose:N,onComplete:P,cardRef:T,doneCard:ce,doneWidth:732,profile:D}),y&&(0,k.jsx)(re,{source:y.source,target:y.target,onDone:F,children:(0,k.jsx)(ce,{})})]})]})}(0,C.createRoot)(document.getElementById(`root`)).render((0,k.jsxs)(x.StrictMode,{children:[(0,k.jsx)(Pt,{}),(0,k.jsx)(_,{})]}));