import{S as e,n as t,x as n,y as r}from"./PrototypeToolsGate-D5sd0Nqk.js";import{t as i}from"./Skeleton-B0pCxjs_.js";import{n as a,t as o}from"./flora-B3EIAPF_.js";var s=t(),c=[`identity`,`identity-blurb`,`brand-wash`,`solid-band`,`solid-field`,`ink-panel`,`logo-hero`,`tags-blurb`,`accent-bar`,`wash-tags`,`desc-plain`,`desc-initial`,`desc-story`,`desc-facts`,`desc-tags`],l=[`desc-plain`,`desc-initial`,`desc-story`,`desc-facts`,`desc-tags`];function u(e=``,t){try{let t=new URLSearchParams(e).get(`v12Side`);if(t&&c.includes(t))return t}catch{}return t&&c.includes(t)?t:`wash-tags`}function d(e,t){return t?.fromDescription&&!l.includes(e)?`desc-plain`:e}var f=r`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,p=e.span`
  position: relative;
  width: ${({$size:e=48})=>`${e}px`};
  height: ${({$size:e=48})=>`${e}px`};
  border-radius: ${({$round:e})=>e?`50%`:`12px`};
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t,$plate:n})=>n?o(e,`surface`):t||o(e,`emphasis`)};
  color: ${({theme:e,$plate:t,$accent:n})=>t?n||o(e,`titleFg`):o(e,`onEmphasis`)};
  ${a.lg}
  font-weight: 600;
  box-shadow: ${({$elevated:e,$onInk:t})=>t?`0 0 0 1px rgba(255, 255, 255, 0.28)`:e?`0 6px 18px rgba(10, 13, 14, 0.14)`:`none`};
  border: ${({$plate:e,theme:t})=>e?`1px solid ${o(t,`border`)}`:`none`};

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,m=e.aside`
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
  height: auto;
  align-self: start;
  ${({$animate:e})=>e&&n`
      animation: ${f} 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,h=e.div`
  box-sizing: border-box;
  width: 100%;
  height: auto;
  flex: 0 0 auto;
  border-radius: ${({$radius:e=16})=>`${e}px`};
  background: ${({theme:e})=>o(e,`surface`)};
  border: ${({$plain:e,theme:t})=>e?`none`:`1px solid ${o(t,`border`)}`};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  ${({$minHeight:e})=>e&&n`
      min-height: ${e}px;
      height: 100%;
    `}
`,g=e.div`
  box-sizing: border-box;
  width: 100%;
  height: auto;
  min-height: 257px;
  padding: 8px;
  border-radius: 24px;
  background: ${({theme:e})=>o(e,`surface`)};
  border: 1px solid ${({theme:e})=>o(e,`border`)};
  display: flex;
`,_=e(i)`
  display: block;
  flex-shrink: 0;
`,v=e.p`
  margin: 0;
  font-family: ${({theme:e})=>e.fonts.system};
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  font-style: ${({$italic:e})=>e?`italic`:`normal`};
  letter-spacing: -0.0004em;
  color: ${({theme:e})=>o(e,`bodyFg`)};
  opacity: ${({$visible:e})=>+!!e};
`,y=e.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e=12})=>`${e}px`};
  padding: ${({$pad:e=`18px 20px 20px`})=>e};
  background: ${({$bg:e})=>e||`transparent`};
  ${({$grow:e})=>e&&n`
      flex: 1 1 auto;
      min-height: 0;
    `}
  ${({$spread:e})=>e&&n`
      flex: 1 1 auto;
      justify-content: space-between;
      min-height: 216px;
    `}
`,b=e.div`
  position: relative;
  height: ${({$tall:e})=>e?`112px`:`96px`};
  flex-shrink: 0;
  background: ${({$soft:e,$accent:t,$mode:n})=>n===`none`?`transparent`:n===`solid`?t||`#4F46E5`:n===`soft`?e||`#EEF2FF`:`linear-gradient(
      180deg,
      ${t||`#4F46E5`} 0%,
      ${t||`#4F46E5`}00 100%
    )`};
`,x=e.div`
  position: absolute;
  left: 19px;
  bottom: -16px;
`,S=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: ${({$pad:e=`28px 20px 22px`})=>e};
  text-align: center;
  background: ${({$bg:e})=>e||`#EEF2FF`};
`,C=e.div`
  height: ${({$tall:e})=>e?`10px`:`4px`};
  width: 100%;
  background: ${({$accent:e})=>e||`#4F46E5`};
`,w=e.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 20px 20px;
  background: ${({$accent:e})=>e||`#4F46E5`};
  color: #fff;
`,T=e.div`
  display: flex;
  align-items: ${({$align:e=`center`})=>e};
  gap: 12px;
`,E=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  align-items: ${({$center:e})=>e?`center`:`stretch`};
  text-align: ${({$center:e})=>e?`center`:`left`};
`,D=e.p`
  margin: 0;
  ${a.lg}
  letter-spacing: -0.02em;
  color: ${({theme:e,$onInk:t})=>t?`#fff`:o(e,`titleFg`)};
`,O=e.p`
  margin: 0;
  ${a.md}
  color: ${({theme:e,$onInk:t,$tint:n,$ink:r})=>t?`rgba(255, 255, 255, 0.82)`:r?o(e,`titleFg`):n||o(e,`bodyFg`)};
  display: inline-flex;
  align-items: center;
  justify-content: ${({$center:e})=>e?`center`:`flex-start`};
  gap: 6px;
  min-width: 0;
`,k=e.span`
  width: 14px;
  height: 14px;
  border-radius: 3px;
  overflow: hidden;
  flex-shrink: 0;
  display: inline-flex;
  background: ${({theme:e})=>o(e,`recessed`)};
  box-shadow: inset 0 0 0 1px rgba(10, 13, 14, 0.06);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`,A=e.p`
  margin: 0;
  ${a.md}
  color: ${({theme:e,$ink:t})=>o(e,t?`titleFg`:`bodyFg`)};
  text-wrap: pretty;
  line-height: 20px;
`,j=e.div`
  height: 1px;
  width: 100%;
  background: ${({theme:e})=>o(e,`borderSubtle`)};
  margin: 2px 0;
`,M=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  ${({$pinBottom:e})=>e&&n`
      margin-top: auto;
    `}
`,N=e.span`
  display: inline-flex;
  align-items: center;
  height: ${({$pill:e})=>e?`20px`:`22px`};
  padding: 0 8px;
  border-radius: ${({$pill:e})=>e?`999px`:`6px`};
  ${a.sm}
  font-weight: ${({$pill:e})=>e?600:500};
  letter-spacing: -0.01em;
  color: ${({theme:e,$accent:t,$neutral:n})=>n?o(e,`titleFg`):t||`#4F46E5`};
  background: ${({theme:e,$soft:t,$neutral:n,$pill:r})=>n&&r?`#eae9e8`:n?o(e,`recessed`):t||`#EEF2FF`};
  box-shadow: ${({theme:e,$accent:t,$neutral:n,$pill:r})=>n&&r?`none`:`inset 0 0 0 1px ${n?o(e,`borderSubtle`):t?`${t}22`:`transparent`}`};
`,P=e.p`
  margin: 0;
  ${a.sm}
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({theme:e})=>o(e,`labelFg`)};
`,F=e.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,I=e.li`
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
`,L=e.span`
  ${a.sm}
  font-weight: 600;
  color: ${({theme:e})=>o(e,`labelFg`)};
`,R=e.span`
  ${a.md}
  color: ${({theme:e})=>o(e,`titleFg`)};
  text-wrap: pretty;
`;function z(e){let t=String(e.description||``).trim();if(!t)return e.industry?`We\u2019ll use this to personalize your trial for ${e.industry}.`:`We’ll use what we found to personalize your trial.`;let n=t.split(/(?<=[.!?])\s+/)[0]||t;return n.length>140?`${n.slice(0,137).trim()}\u2026`:n}function B({profile:e,logoSrc:t,brandTheme:n,size:r=48,elevated:i=!1,plate:a=!1,onInk:o=!1}){return(0,s.jsx)(p,{$size:r,$elevated:i,$plate:a,$onInk:o,$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,s.jsx)(`img`,{src:t,alt:``}):e.logoInitial})}function V({host:e,faviconSrc:t,onInk:n=!1,center:r=!1,tint:i,ink:a=!1,showFavicon:o=!0}){return e?(0,s.jsxs)(O,{$onInk:n,$center:r,$tint:i,$ink:a,children:[!n&&o&&t?(0,s.jsx)(k,{"aria-hidden":`true`,children:(0,s.jsx)(`img`,{src:t,alt:``})}):null,(0,s.jsx)(`span`,{children:e})]}):null}function H({profile:e,logoSrc:t,brandTheme:n,favicon:r,showIndustry:i=!0}){return(0,s.jsxs)(T,{$align:`flex-start`,children:[(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n}),(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,faviconSrc:r}),i&&e.industry?(0,s.jsx)(O,{children:e.industry}):null]})]})}function U({profile:e,logoSrc:t,brandTheme:n,faviconSrc:r,retail:i=!1,variant:a=`identity-blurb`,ready:o=!0,animate:c=!0}){if(!o){let e=a===`desc-plain`,t=e?(0,s.jsxs)(y,{$gap:16,$pad:`12px`,$spread:!0,children:[(0,s.jsx)(_,{style:{width:100,height:24,borderRadius:4}}),(0,s.jsxs)(E,{children:[(0,s.jsx)(_,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(_,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(_,{style:{width:`100%`,height:16,borderRadius:4}})]}),(0,s.jsxs)(M,{children:[(0,s.jsx)(_,{style:{width:100,height:20,borderRadius:999}}),(0,s.jsx)(_,{style:{width:100,height:20,borderRadius:999}}),(0,s.jsx)(_,{style:{width:100,height:20,borderRadius:999}})]}),(0,s.jsx)(v,{$visible:!1,$italic:!0,children:`AI-generated content from website.`})]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(b,{$mode:`none`,$tall:!0,children:(0,s.jsx)(x,{children:(0,s.jsx)(_,{style:{width:52,height:52,borderRadius:16}})})}),(0,s.jsxs)(y,{$gap:16,$pad:`20px`,$grow:!0,children:[(0,s.jsxs)(E,{children:[(0,s.jsx)(_,{style:{width:100,height:24,borderRadius:4}}),(0,s.jsx)(_,{style:{width:100,height:16,borderRadius:4}})]}),(0,s.jsxs)(E,{children:[(0,s.jsx)(_,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(_,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(_,{style:{width:`100%`,height:16,borderRadius:4}})]}),(0,s.jsxs)(M,{children:[(0,s.jsx)(_,{style:{width:100,height:20,borderRadius:999}}),(0,s.jsx)(_,{style:{width:100,height:20,borderRadius:999}}),(0,s.jsx)(_,{style:{width:100,height:20,borderRadius:999}})]}),(0,s.jsx)(v,{$visible:!1,children:`AI-generated content from website.`})]})]});return(0,s.jsx)(m,{$retail:i,$animate:c,children:e?(0,s.jsx)(g,{children:(0,s.jsx)(h,{$plain:!0,$radius:16,$minHeight:240,children:t})}):(0,s.jsx)(h,{$radius:24,children:t})})}let l=z(e),u=r||t,d=n?.accentSoft||n?.latte||`#EEF2FF`,f=n?.accent||`#4F46E5`,p=(e.tags||[]).filter(t=>t&&t!==e.host).slice(0,3),k=null;if(a===`identity`)k=(0,s.jsx)(y,{$gap:0,$pad:`20px`,children:(0,s.jsx)(H,{profile:e,logoSrc:t,brandTheme:n,favicon:u})});else if(a===`identity-blurb`)k=(0,s.jsxs)(y,{$gap:14,$pad:`20px`,children:[(0,s.jsx)(H,{profile:e,logoSrc:t,brandTheme:n,favicon:u}),(0,s.jsx)(j,{}),(0,s.jsx)(A,{children:l})]});else if(a===`brand-wash`)k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(b,{$soft:d,$accent:f,$mode:`gradient`,children:(0,s.jsx)(x,{children:(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n,size:52,elevated:!0})})}),(0,s.jsxs)(y,{$gap:10,$pad:`34px 20px 20px`,children:[(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,faviconSrc:u})]}),(0,s.jsx)(A,{children:l})]})]});else if(a===`wash-tags`){let r=p.length>0?p:e.industry?[e.industry]:[];k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(b,{$soft:d,$accent:f,$mode:`gradient`,$tall:!0,children:(0,s.jsx)(x,{children:(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n,size:52,elevated:!0})})}),(0,s.jsxs)(y,{$gap:16,$pad:`20px`,$grow:!0,children:[(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,faviconSrc:u,showFavicon:!1,ink:!0})]}),(0,s.jsx)(A,{$ink:!0,children:l}),r.length?(0,s.jsx)(M,{children:r.map(e=>(0,s.jsx)(N,{$neutral:!0,$pill:!0,children:e},e))}):null,(0,s.jsx)(v,{$visible:!0,children:`AI-generated content from website.`})]})]})}else if(a===`desc-plain`){let t=p.length>0?p:e.industry?[e.industry]:[];k=(0,s.jsxs)(y,{$gap:16,$pad:`12px`,$spread:!0,children:[(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(A,{$ink:!0,children:l})]}),t.length?(0,s.jsx)(M,{children:t.map(e=>(0,s.jsx)(N,{$neutral:!0,$pill:!0,children:e},e))}):null,(0,s.jsx)(v,{$visible:!0,$italic:!0,children:`AI-generated content from website.`})]})}else if(a===`solid-band`)k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(b,{$accent:f,$mode:`solid`,children:(0,s.jsx)(x,{children:(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n,size:52,elevated:!0})})}),(0,s.jsxs)(y,{$gap:10,$pad:`34px 20px 20px`,children:[(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,faviconSrc:u}),e.industry?(0,s.jsx)(O,{children:e.industry}):null]}),(0,s.jsx)(A,{children:l})]})]});else if(a===`solid-field`)k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(y,{$gap:14,$pad:`20px`,$bg:d,children:(0,s.jsxs)(T,{children:[(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n,size:56,elevated:!0}),(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,faviconSrc:u}),e.industry?(0,s.jsx)(O,{children:e.industry}):null]})]})}),(0,s.jsx)(y,{$gap:0,$pad:`16px 20px 20px`,children:(0,s.jsx)(A,{children:l})})]});else if(a===`ink-panel`)k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(w,{$accent:f,children:[(0,s.jsxs)(T,{children:[(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n,size:44,onInk:!0}),(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{$onInk:!0,children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,onInk:!0})]})]}),e.industry?(0,s.jsx)(O,{$onInk:!0,children:e.industry}):null]}),(0,s.jsx)(y,{$gap:0,$pad:`16px 20px 20px`,children:(0,s.jsx)(A,{children:l})})]});else if(a===`logo-hero`)k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(S,{$bg:d,$pad:`36px 20px 28px`,children:(0,s.jsx)(B,{profile:e,logoSrc:t,brandTheme:n,size:80,elevated:!0})}),(0,s.jsxs)(y,{$gap:8,$pad:`18px 20px 20px`,children:[(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(V,{host:e.host,faviconSrc:u})]}),(0,s.jsx)(A,{children:l})]})]});else if(a===`tags-blurb`)k=(0,s.jsxs)(y,{$gap:14,$pad:`20px`,children:[(0,s.jsx)(H,{profile:e,logoSrc:t,brandTheme:n,favicon:u,showIndustry:!1}),p.length?(0,s.jsx)(M,{children:p.map(e=>(0,s.jsx)(N,{$accent:f,$soft:d,children:e},e))}):e.industry?(0,s.jsx)(M,{children:(0,s.jsx)(N,{$accent:f,$soft:d,children:e.industry})}):null,(0,s.jsx)(A,{children:l})]});else if(a===`desc-initial`)k=(0,s.jsxs)(y,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(P,{children:`From your description`}),(0,s.jsxs)(T,{$align:`flex-start`,children:[(0,s.jsx)(B,{profile:e,size:48,elevated:!0}),(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),e.industry?(0,s.jsx)(O,{children:e.industry}):null]})]}),(0,s.jsx)(A,{children:l})]});else if(a===`desc-story`){let t=p.length>0?p:e.industry?[e.industry]:[];k=(0,s.jsxs)(y,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(P,{children:`From your description`}),(0,s.jsx)(D,{children:e.brand||`Your business`}),(0,s.jsx)(A,{children:l}),t.length?(0,s.jsx)(M,{$pinBottom:!0,children:t.map(e=>(0,s.jsx)(N,{$neutral:!0,children:e},e))}):null]})}else if(a===`desc-facts`){let t=[e.industry?{label:`Industry`,value:e.industry}:null,e.subIndustry?{label:`Location`,value:e.subIndustry}:null,p.find(e=>/online|store|shop/i.test(e))?{label:`Channels`,value:p.find(e=>/online|store|shop/i.test(e))}:null].filter(Boolean);k=(0,s.jsxs)(y,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(P,{children:`From your description`}),(0,s.jsx)(D,{children:e.brand||`Your business`}),t.length?(0,s.jsx)(F,{children:t.map(e=>(0,s.jsxs)(I,{children:[(0,s.jsx)(L,{children:e.label}),(0,s.jsx)(R,{children:e.value})]},e.label))}):null,(0,s.jsx)(j,{}),(0,s.jsx)(A,{children:l})]})}else if(a===`desc-tags`){let t=p.length>0?p:e.industry?[e.industry]:[];k=(0,s.jsxs)(y,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(P,{children:`From your description`}),(0,s.jsxs)(E,{children:[(0,s.jsx)(D,{children:e.brand||`Your business`}),e.industry?(0,s.jsx)(O,{children:e.industry}):null]}),(0,s.jsx)(A,{children:l}),t.length?(0,s.jsx)(M,{$pinBottom:!0,children:t.map(e=>(0,s.jsx)(N,{$neutral:!0,children:e},e))}):null]})}else k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(C,{$accent:f,$tall:!0}),(0,s.jsxs)(y,{$gap:14,$pad:`18px 20px 20px`,children:[(0,s.jsx)(H,{profile:e,logoSrc:t,brandTheme:n,favicon:u}),(0,s.jsx)(A,{children:l})]})]});return(0,s.jsx)(m,{$retail:i,$animate:c,children:a===`desc-plain`?(0,s.jsx)(g,{children:(0,s.jsx)(h,{$plain:!0,$radius:16,$minHeight:240,children:k})}):a===`wash-tags`?(0,s.jsx)(h,{$radius:24,children:k}):(0,s.jsx)(h,{children:k})})}export{u as n,d as r,U as t};