import{a as e,f as t,l as n,n as r,t as i,u as a}from"./jsx-runtime-CVKsFo_p.js";import{h as o}from"./StyledBaseIcon-DI987hoB.js";import"./LaunchpadMainContent-hFxRLf9O.js";import{t as s}from"./check-double-stroke-XUYoqgrk.js";import{t as c}from"./trial-welcome-hero-DCUOBP_g.js";var l=t(a(),1),u=t(n(),1),d=i(),f=o,p={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},m=[()=>`Setting up support channels for your customers`,e=>`Finding the best content from ${e}`,()=>`Creating views and ticket fields related to your business`,()=>`Configuring your AI agent`],h={normal:{initialDelay:250,revealStagger:1100,spin:850},reduced:{initialDelay:20,revealStagger:70,spin:90}};function g(e){let t=e.trim();if(!t)return`your website`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./,``)||t}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./,``).replace(/\/.*$/,``)}}var _=r`
  from { opacity: 0; }
  to { opacity: 1; }
`,v=r`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,y=e.div`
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
  animation: ${_} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,b=e.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${f.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${v} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,x=e.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,S=e.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  gap: 24px;
  padding: 48px 40px 32px;

  @media (max-width: 480px) {
    padding: 32px 24px 24px;
  }
`;e.span`
  display: inline-flex;
  color: ${p.logoFg};

  svg {
    width: 30px;
    height: 30px;
  }
`;var C=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,w=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${p.titleFg};
`,T=e.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${p.descFg};
`,E=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,D=e.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${p.labelFg};
`,O=e.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${p.inputBorder};
  border-radius: 4px;
  background: ${f.white};
  color: ${p.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${p.placeholderFg};
  }

  &:hover {
    border-color: #c2c8cc;
  }

  &:focus {
    border-color: ${p.inputFocusBorder};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }
`,k=e.button`
  align-self: flex-start;
  margin-top: 4px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${p.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,A=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${p.footerBorder};
`,j=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${p.linkFg};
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
`,M=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${p.emphasis};
  color: ${f.white};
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
`,N=e.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 52%;
  min-width: 0;
  padding: 30px;
  background: ${p.heroGradient};

  @media (max-width: 860px) {
    flex: 1 1 auto;
    padding: 24px;
  }
`,P=e.div`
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
`,F=e.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,I=e.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${f.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${v} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,L=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${f.black};
`,R=e.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,z=r`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,B=e.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${z} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,V=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,H=r`
  to { transform: rotate(360deg); }
`,U=e.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${p.spinnerTrack};
  border-top-color: ${p.successFg};
  animation: ${H} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,W=e.span`
  display: inline-flex;
  color: ${p.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,G=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${p.titleFg};
`;function K({domain:e,onComplete:t}){let n=m.map(t=>t(e)),[r,i]=(0,l.useState)(()=>n.map(()=>`hidden`)),a=(0,l.useRef)(t);return(0,l.useEffect)(()=>{a.current=t}),(0,l.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,{initialDelay:t,revealStagger:r,spin:o}=e?h.reduced:h.normal;i(n.map(()=>`hidden`));let s=[];n.forEach((e,n)=>{let a=t+n*r;s.push(setTimeout(()=>{i(e=>{let t=[...e];return t[n]=`loading`,t})},a)),s.push(setTimeout(()=>{i(e=>{let t=[...e];return t[n]=`done`,t})},a+o))});let c=e?150:700,l=t+(n.length-1)*r+o+c;return s.push(setTimeout(()=>{a.current?.()},l)),()=>s.forEach(clearTimeout)},[e]),(0,d.jsxs)(I,{role:`dialog`,"aria-labelledby":`trial-loading-title`,"aria-busy":`true`,children:[(0,d.jsx)(L,{id:`trial-loading-title`,children:`Setting up your Zendesk trial`}),(0,d.jsx)(R,{children:n.map((e,t)=>r[t]===`hidden`?null:(0,d.jsxs)(B,{children:[(0,d.jsx)(V,{"aria-hidden":`true`,children:r[t]===`done`?(0,d.jsx)(W,{children:(0,d.jsx)(s,{})}):(0,d.jsx)(U,{})}),(0,d.jsx)(G,{children:e})]},e))})]})}function q({onComplete:e,onSkip:t}){let[n,r]=(0,l.useState)(`joescoffee.com`),[i,a]=(0,l.useState)(`welcome`),o=()=>{n.trim()&&a(`loading`)};return i===`loading`?(0,u.createPortal)((0,d.jsx)(y,{children:(0,d.jsx)(K,{domain:g(n),onComplete:e})}),document.body):(0,u.createPortal)((0,d.jsx)(y,{children:(0,d.jsxs)(b,{role:`dialog`,"aria-labelledby":`trial-welcome-title`,children:[(0,d.jsxs)(x,{children:[(0,d.jsxs)(S,{children:[(0,d.jsxs)(C,{children:[(0,d.jsx)(w,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,d.jsx)(T,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,d.jsxs)(E,{children:[(0,d.jsx)(D,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,d.jsx)(O,{id:`trial-welcome-url`,type:`url`,placeholder:`https://joescoffee.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),o())},autoFocus:!0}),(0,d.jsx)(k,{type:`button`,children:`Add content manually`})]})]}),(0,d.jsxs)(A,{children:[(0,d.jsx)(j,{type:`button`,onClick:t,children:`Skip`}),(0,d.jsx)(M,{type:`button`,onClick:o,children:`Next`})]})]}),(0,d.jsx)(N,{children:(0,d.jsx)(P,{children:(0,d.jsx)(F,{src:c,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}export{q as t};