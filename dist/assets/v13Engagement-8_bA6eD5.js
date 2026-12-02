import{a as e,c as t,f as n,r,t as i,u as a}from"./jsx-runtime-CVKsFo_p.js";import{t as o}from"./PrototypeToolsGate-3rb0__1m.js";/* empty css             */import{t as s}from"./variants-CZmBMQ6n.js";var c=t(),l=n(a(),1),u=i(),d=r`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: #f8f9f9;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
`,f=e.main`
  max-width: 820px;
  margin: 0 auto;
  padding: 48px 24px 64px;
`,p=e.p`
  margin: 0 0 8px;
  color: #646864;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,m=e.h1`
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.25;
  color: #2f3941;
`,h=e.p`
  margin: 0 0 28px;
  color: #68737d;
  font-size: 16px;
  line-height: 1.5;
`,g=e.p`
  margin: 0 0 24px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #e3e6e8;
  background: #fff;
  color: #68737d;
  font-size: 13px;
  line-height: 1.45;
`,_=e.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #d8dcde;
  background: #fff;
  color: #2f3941;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;

  input {
    margin: 0;
    accent-color: #0b7375;
  }
`,v=e.div`
  display: grid;
  gap: 16px;
`,y=e.article`
  padding: 20px 22px;
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  box-shadow: 0 1px 2px rgba(10, 13, 14, 0.04);
`,b=e.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 8px;
`,x=e.span`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 99px;
  background: #ecf9f9;
  color: #0b7375;
  font-size: 12px;
  font-weight: 600;
`,S=e.h2`
  margin: 0;
  font-size: 18px;
  color: #2f3941;
`,C=e.p`
  margin: 0 0 14px;
  color: #68737d;
  font-size: 14px;
  line-height: 1.45;
`,w=e.ul`
  margin: 0 0 16px;
  padding: 12px 12px 12px 28px;
  border-radius: 10px;
  background: #f8f9f9;
  border: 1px solid #e8ebed;
  color: #2f3941;
  font-size: 13px;
  line-height: 1.45;
`,T=e.li`
  margin: 0 0 6px;

  &:last-child {
    margin-bottom: 0;
  }

  strong {
    color: #0b7375;
  }
`,E=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`,D=e.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  ${({$primary:e})=>e?`
    background: #2f3941;
    color: #fff;
    border: 1px solid #2f3941;

    &:hover {
      background: #1f272d;
      border-color: #1f272d;
    }
  `:`
    background: #fff;
    color: #2f3941;
    border: 1px solid #d8dcde;

    &:hover {
      border-color: #698cd3;
      color: #3355a0;
    }
  `}
`;function O(e,t){return t?`${e}${e.includes(`?`)?`&`:`?`}changes=1`:e}function k(){let[e,t]=(0,l.useState)(!1),n=(0,l.useMemo)(()=>s,[]);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(d,{}),(0,u.jsxs)(f,{children:[(0,u.jsx)(p,{children:`V13 fork · Engagement explorations`}),(0,u.jsx)(m,{children:`Improve Launchpad engagement`}),(0,u.jsx)(h,{children:`Design explorations for how unfinished essentials get attention after the sample ticket. Open Launchpad to review the treatment, or run the full journey when you want the end-to-end experience.`}),(0,u.jsx)(g,{children:`More variants (B2, C3, …) will land here as each exploration is directed — this hub starts with A1 only.`}),(0,u.jsxs)(_,{children:[(0,u.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Open explorations with changes highlighted`]}),(0,u.jsx)(v,{children:n.map(t=>(0,u.jsxs)(y,{children:[(0,u.jsxs)(b,{children:[(0,u.jsx)(x,{children:t.badge}),(0,u.jsx)(S,{children:t.title})]}),(0,u.jsx)(C,{children:t.body}),t.changes?.length?(0,u.jsx)(w,{"aria-label":`${t.badge} changes`,children:t.changes.map(e=>(0,u.jsxs)(T,{children:[(0,u.jsx)(`strong`,{children:e.title}),` — `,e.detail]},e.id))}):null,(0,u.jsxs)(E,{children:[(0,u.jsx)(D,{href:O(t.launchpadHref,e),$primary:!0,children:`View Launchpad`}),(0,u.jsx)(D,{href:O(t.flowHref,e),children:`Full flow`})]})]},t.id))})]})]})}(0,c.createRoot)(document.getElementById(`root`)).render((0,u.jsxs)(l.StrictMode,{children:[(0,u.jsx)(k,{}),(0,u.jsx)(o,{})]}));