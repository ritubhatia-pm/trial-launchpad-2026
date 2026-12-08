import{a as e,d as t,l as n,r,t as i}from"./jsx-runtime-DnFORT_7.js";import{t as a}from"./src-CNyK9DRa.js";import{t as o}from"./PrototypeToolsGate-D1NxwRvH.js";import{t as s}from"./ThemeProvider-BAsgCpCx.js";/* empty css             */import{i as c,r as l}from"./domainProfile-l26A0KqS.js";import{n as u,t as d}from"./flora-d010RsX3.js";import{t as f}from"./BrandSidePreview-Cmfotm8i.js";var p=t(n(),1),m=a(),h=i(),g=r`
  html,
  body {
    height: auto;
    min-height: 100%;
    overflow: auto;
  }

  #root {
    min-height: 100%;
  }
`,_=[{id:`identity`,label:`A · Compact identity`,note:`Quiet · logo, domain, industry`,variant:`identity`},{id:`identity-blurb`,label:`B · Identity + blurb`,note:`Quiet · with what we found`,variant:`identity-blurb`},{id:`brand-wash`,label:`C · Brand wash`,note:`Gradient · brand color field`,variant:`brand-wash`},{id:`wash-tags`,label:`C+H · Wash + tags`,note:`Gradient wash + enrichment chips + blurb`,variant:`wash-tags`},{id:`solid-band`,label:`D · Solid band`,note:`Solid · brand color block`,variant:`solid-band`},{id:`solid-field`,label:`E · Soft solid row`,note:`Solid · soft tint band + row`,variant:`solid-field`},{id:`ink-panel`,label:`F · Ink panel`,note:`Solid · full brand color header`,variant:`ink-panel`},{id:`logo-hero`,label:`G · Logo poster`,note:`Solid soft · mark alone up top`,variant:`logo-hero`},{id:`tags-blurb`,label:`H · Tags + blurb`,note:`Quiet · enrichment chips`,variant:`tags-blurb`},{id:`accent-bar`,label:`I · Accent bar`,note:`Solid · thick brand bar`,variant:`accent-bar`}],v=[{id:`desc-plain`,label:`N · Plain card (production default)`,note:`Figma 3520:25160 / 3520:25190 · name, blurb, tags, disclaimer`,variant:`desc-plain`},{id:`desc-initial`,label:`J · Monogram + story`,note:`Fallback · letter mark + name + industry + blurb`,variant:`desc-initial`},{id:`desc-story`,label:`K · Story first`,note:`Fallback · blurb as hero, neutral tags below`,variant:`desc-story`},{id:`desc-facts`,label:`L · Fact rows`,note:`Fallback · industry / location / channels + blurb`,variant:`desc-facts`},{id:`desc-tags`,label:`M · Name + tags`,note:`Fallback · name, blurb, neutral enrichment chips`,variant:`desc-tags`}],y=`BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store. Popular items include the Starter Succulent Set and Ceramic Planter Duo. We’re open Tuesday–Sunday, 10am–6pm. Customers can return unused products within 30 days for store credit, an exchange, or a refund. We also offer local delivery within 10 miles.`,b=e.main`
  box-sizing: border-box;
  min-height: 100dvh;
  padding: 48px clamp(24px, 4vw, 48px) 72px;
  background: ${({theme:e})=>d(e,`canvas`)};
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};
`,x=e.header`
  max-width: 560px;
  margin: 0 0 40px;
`,S=e.h1`
  margin: 0 0 8px;
  ${u.xxl}
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${({theme:e})=>d(e,`titleFg`)};
`,C=e.p`
  margin: 0;
  ${u.md}
  color: ${({theme:e})=>d(e,`bodyFg`)};
  text-wrap: pretty;
`,w=e.section`
  margin: 0 0 56px;
`,T=e.h2`
  margin: 0 0 6px;
  ${u.xl}
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${({theme:e})=>d(e,`titleFg`)};
`,E=e.p`
  margin: 0 0 28px;
  max-width: 560px;
  ${u.md}
  color: ${({theme:e})=>d(e,`bodyFg`)};
  text-wrap: pretty;
`,D=e.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 336px));
  gap: 40px 36px;
  align-items: start;
`,O=e.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`,k=e.h3`
  margin: 0;
  ${u.md}
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({theme:e})=>d(e,`titleFg`)};
`,A=e.p`
  margin: 0;
  ${u.sm}
  color: ${({theme:e})=>d(e,`bodyFg`)};
`;function j({options:e,profile:t,logoSrc:n,faviconSrc:r,brandTheme:i}){return(0,h.jsx)(D,{children:e.map(e=>(0,h.jsxs)(O,{children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(k,{children:e.label}),(0,h.jsx)(A,{children:e.note})]}),(0,h.jsx)(f,{profile:t,logoSrc:n,faviconSrc:r,brandTheme:i,variant:e.variant,ready:!0,animate:!1})]},e.id))})}function M(){let e=c(`swiftfinance.io`),t=e.brandTheme,n=t?.useAssets?t.logo:null,r=l(y);return(0,h.jsxs)(s,{children:[(0,h.jsx)(g,{}),(0,h.jsxs)(b,{children:[(0,h.jsxs)(x,{children:[(0,h.jsx)(S,{children:`Side panel options`}),(0,h.jsx)(C,{children:`Two enrichment paths: website (logo + brand color) and description only (no domain, no logo, no brand color).`})]}),(0,h.jsxs)(w,{children:[(0,h.jsx)(T,{children:`With a website`}),(0,h.jsx)(E,{children:`Logo, favicon, brand color, industry, blurb — solid and gradient treatments for production.`}),(0,h.jsx)(j,{options:_,profile:e,logoSrc:n,faviconSrc:n,brandTheme:t})]}),(0,h.jsxs)(w,{id:`desc`,children:[(0,h.jsx)(T,{children:`No domain · description only`}),(0,h.jsx)(E,{children:`User pasted a business description (BrightBloom sample). We infer name, industry, location, and tags — no logo asset or brand color.`}),(0,h.jsx)(j,{options:v,profile:r})]})]})]})}(0,m.createRoot)(document.getElementById(`root`)).render((0,h.jsxs)(p.StrictMode,{children:[(0,h.jsx)(M,{}),(0,h.jsx)(o,{})]}));