import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{Bt as t,It as n,Vt as r,gt as i,jt as a,nt as o,rt as s}from"./LaunchpadMainContent-B5wAvUhx.js";var c=e(t(),1),l=e(r()),u=i(),d=(0,l.forwardRef)(({title:e,titleId:t,...n},r)=>(0,u.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,u.jsx)(`title`,{id:t,children:e}):null,(0,u.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M13.1 12c-1.2 1.5-3 2.5-5.1 2.5-3.6 0-6.5-2.9-6.5-6.5S4.4 1.5 8 1.5c2.2 0 4.1 1.1 5.3 2.7m.2-3.7V4c0 .3-.2.5-.5.5H9.5`})]})),f=a,p={surface:f.white,border:`#dcdcda`,labelFg:`#646864`,itemFg:`#2f3130`,activeBg:`#2f3130`,activeFg:f.white,hoverBg:`rgba(100, 104, 100, 0.08)`},m=n.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  width: 220px;
  padding: 10px;
  box-sizing: border-box;
  background: ${p.surface};
  border: 1px solid ${p.border};
  border-radius: 14px;
  box-shadow: 0 12px 28px rgba(10, 13, 14, 0.18);
  font-family: inherit;

  @media (max-width: 480px) {
    width: auto;
    left: 16px;
    right: 16px;
    bottom: 16px;
  }
`,h=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px 8px;
`,g=n.span`
  font-size: 11px;
  line-height: 16px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: ${p.labelFg};
`,_=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${p.labelFg};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${p.hoverBg};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,v=n.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,y=n.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 10px;
  background: ${({$active:e})=>e?p.activeBg:`transparent`};
  color: ${({$active:e})=>e?p.activeFg:p.itemFg};
  font-family: inherit;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  letter-spacing: -0.1px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${({$active:e})=>e?p.activeBg:p.hoverBg};
  }

  svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    opacity: ${({$active:e})=>+!!e};
    transition: opacity 0.15s ease;
  }
`,b=n.span`
  flex: 1;
  min-width: 0;
`,x=n.div`
  height: 1px;
  margin: 6px 4px;
  background: ${p.border};
`,S=n.a`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  background: ${({$active:e})=>e?p.hoverBg:`transparent`};
  color: ${p.itemFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.1px;
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${p.hoverBg};
  }
`,C=[{id:`welcome`,label:`Trial Welcome`},{id:`launchpad`,label:`Trial launchpad`},{id:`post-trial`,label:`Post-onboarding launchpad`}],w=[{id:`main`,label:`V1`,href:`/`},{id:`v2`,label:`V2`,href:`/v2/`},{id:`v3`,label:`V3`,href:`/v3/`},{id:`v4`,label:`V4`,href:`/v4/`},{id:`v5`,label:`V5`,href:`/v5/`},{id:`v6`,label:`V6`,href:`/v6/`},{id:`v7`,label:`V7`,href:`/v7/`},{id:`v6-mobile`,label:`Mobile v6`,href:`/v6-mobile/`}];function T(){if(typeof window>`u`)return`main`;let e=window.location.pathname;return e.startsWith(`/v7`)?`v7`:e.startsWith(`/v6-mobile`)?`v6-mobile`:e.startsWith(`/v6`)?`v6`:e.startsWith(`/v5`)?`v5`:e.startsWith(`/v4`)?`v4`:e.startsWith(`/v3`)?`v3`:e.startsWith(`/v2`)?`v2`:`main`}function E({current:e,onSelect:t}){let[n,r]=(0,l.useState)(!0),i=T();return(0,c.createPortal)((0,u.jsxs)(m,{role:`navigation`,"aria-label":`Prototype navigation`,children:[(0,u.jsxs)(h,{children:[(0,u.jsx)(g,{children:`Prototype`}),(0,u.jsx)(_,{type:`button`,onClick:()=>r(e=>!e),"aria-expanded":n,"aria-label":n?`Collapse prototype navigation`:`Expand prototype navigation`,children:n?(0,u.jsx)(s,{}):(0,u.jsx)(o,{})})]}),n&&(0,u.jsxs)(v,{children:[C.map(n=>{let r=e===n.id;return(0,u.jsxs)(y,{type:`button`,$active:r,"aria-current":r?`page`:void 0,onClick:()=>t(n.id),children:[(0,u.jsx)(b,{children:n.label}),(0,u.jsx)(d,{"aria-hidden":`true`})]},n.id)}),(0,u.jsx)(x,{"aria-hidden":`true`}),w.map(e=>{let t=i===e.id;return(0,u.jsx)(S,{href:e.href,$active:t,"aria-current":t?`page`:void 0,children:e.label},e.id)})]})]}),document.body)}export{E as t};