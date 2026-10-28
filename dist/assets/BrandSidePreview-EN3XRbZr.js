import{S as e,n as t,x as n,y as r}from"./PrototypeToolsGate-DCQQruGL.js";import{t as i}from"./Skeleton-Bdzvk1Xi.js";import{n as a,t as o}from"./flora-DvXE1ZQ2.js";var s=t(),c=[`identity`,`identity-blurb`,`brand-wash`,`solid-band`,`solid-field`,`ink-panel`,`logo-hero`,`tags-blurb`,`accent-bar`,`wash-tags`,`desc-plain`,`desc-initial`,`desc-story`,`desc-facts`,`desc-tags`],l=[`desc-plain`,`desc-initial`,`desc-story`,`desc-facts`,`desc-tags`];function u(e=``,t){try{let t=new URLSearchParams(e).get(`v12Side`);if(t&&c.includes(t))return t}catch{}return t&&c.includes(t)?t:`wash-tags`}function d(e,t){return t?.fromDescription&&!l.includes(e)?`desc-plain`:e}var f=r`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,p=e.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e=0})=>`${e}px`};
  min-width: 0;
  animation: ${f} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,m={wash:!0,logo:!0,identity:!0,blurb:!0,tags:!0},h={wash:!1,logo:!1,identity:!1,blurb:!1,tags:!1};function g(e,t){return t?{...h,...t}:e?m:h}var _=e.span`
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
`,v=e.aside`
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
  height: 100%;
  align-self: stretch;
  ${({$animate:e})=>e&&n`
      animation: ${f} 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,y=e.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  flex: 1 1 auto;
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
`,b=e.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 257px;
  padding: 8px;
  border-radius: 24px;
  background: ${({theme:e})=>o(e,`surface`)};
  border: 1px solid ${({theme:e})=>o(e,`border`)};
  display: flex;
`,x=e(i)`
  display: block;
  flex-shrink: 0;
`,S=e.p`
  margin: 0;
  font-family: ${({theme:e})=>e.fonts.system};
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  font-style: ${({$italic:e})=>e?`italic`:`normal`};
  letter-spacing: -0.0004px;
  color: ${({theme:e})=>o(e,`labelFg`)};
  opacity: ${({$visible:e})=>+!!e};
  ${({$pin:e})=>e&&n`
      margin-top: auto;
    `}
`,C=e.div`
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
`,w=e.div`
  position: relative;
  height: ${({$tall:e})=>e?`112px`:`96px`};
  flex-shrink: 0;
  /* Figma 3701:7719 — wash sits under the 24px shell clip. */
  border-radius: ${({$tall:e})=>e?`16px 16px 0 0`:`0`};
  background: ${({$soft:e,$accent:t,$mode:n})=>n===`none`?`transparent`:n===`solid`?t||`#4d42cc`:n===`soft`?e||`#EEF2FF`:`linear-gradient(
      180deg,
      ${t||`#4d42cc`} 0%,
      ${t||`#4d42cc`}00 100%
    )`};
`,T=e.div`
  position: absolute;
  left: 19px;
  ${({$figma:e})=>e?n`
          top: 67px;
        `:n`
          bottom: -16px;
        `}
`,E=e.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: ${({$pad:e=`28px 20px 22px`})=>e};
  text-align: center;
  background: ${({$bg:e})=>e||`#EEF2FF`};
`,D=e.div`
  height: ${({$tall:e})=>e?`10px`:`4px`};
  width: 100%;
  background: ${({$accent:e})=>e||`#4F46E5`};
`,O=e.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 20px 20px;
  background: ${({$accent:e})=>e||`#4F46E5`};
  color: #fff;
`,k=e.div`
  display: flex;
  align-items: ${({$align:e=`center`})=>e};
  gap: 12px;
`,A=e.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e=4})=>`${e}px`};
  min-width: 0;
  width: ${({$full:e})=>e?`100%`:`auto`};
  align-items: ${({$center:e})=>e?`center`:`stretch`};
  text-align: ${({$center:e})=>e?`center`:`left`};
`,j=e.p`
  margin: 0;
  ${a.lg}
  /* Figma 3701:7723 — Large/Bold 18/24, tracking -0.45px. */
  letter-spacing: -0.45px;
  color: ${({theme:e,$onInk:t})=>t?`#fff`:o(e,`titleFg`)};
`,M=e.p`
  margin: 0;
  ${a.md}
  /* Figma 3701:7725 — Medium/Default tracking -0.154px. */
  letter-spacing: -0.154px;
  color: ${({theme:e,$onInk:t,$tint:n,$ink:r})=>t?`rgba(255, 255, 255, 0.82)`:r?o(e,`titleFg`):n||o(e,`bodyFg`)};
  display: inline-flex;
  align-items: center;
  justify-content: ${({$center:e})=>e?`center`:`flex-start`};
  gap: 6px;
  min-width: 0;
`,N=e.span`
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
`,P=e.p`
  margin: 0;
  ${a.md}
  letter-spacing: -0.154px;
  color: ${({theme:e,$ink:t})=>o(e,t?`titleFg`:`bodyFg`)};
  text-wrap: pretty;
  line-height: 20px;
`,F=e.div`
  height: 1px;
  width: 100%;
  background: ${({theme:e})=>o(e,`borderSubtle`)};
  margin: 2px 0;
`,I=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  ${({$pinBottom:e})=>e&&n`
      margin-top: auto;
    `}
`,L=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: ${({$pill:e})=>e?`20px`:`22px`};
  /* Figma 🌸 Tag pill — px 8, py 2. */
  padding: ${({$pill:e})=>e?`2px 8px`:`0 8px`};
  box-sizing: border-box;
  border-radius: ${({$pill:e})=>e?`999px`:`6px`};
  ${a.sm}
  font-weight: ${({$pill:e})=>e?600:500};
  letter-spacing: -0.01em;
  color: ${({theme:e,$accent:t,$neutral:n})=>n?o(e,`titleFg`):t||`#4F46E5`};
  background: ${({theme:e,$soft:t,$neutral:n,$pill:r})=>n&&r?`#eae9e8`:n?o(e,`recessed`):t||`#EEF2FF`};
  box-shadow: ${({theme:e,$accent:t,$neutral:n,$pill:r})=>n&&r?`none`:`inset 0 0 0 1px ${n?o(e,`borderSubtle`):t?`${t}22`:`transparent`}`};
`,R=e.p`
  margin: 0;
  ${a.sm}
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({theme:e})=>o(e,`labelFg`)};
`,z=e.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,B=e.li`
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
`,V=e.span`
  ${a.sm}
  font-weight: 600;
  color: ${({theme:e})=>o(e,`labelFg`)};
`,H=e.span`
  ${a.md}
  color: ${({theme:e})=>o(e,`titleFg`)};
  text-wrap: pretty;
`;function U(e){let t=String(e.description||``).trim();if(!t)return e.industry?`We\u2019ll use this to personalize your trial for ${e.industry}.`:`We’ll use what we found to personalize your trial.`;let n=t.split(/(?<=[.!?])\s+/)[0]||t;return n.length>140?`${n.slice(0,137).trim()}\u2026`:n}function W({profile:e,logoSrc:t,brandTheme:n,size:r=48,elevated:i=!1,plate:a=!1,onInk:o=!1}){return(0,s.jsx)(_,{$size:r,$elevated:i,$plate:a,$onInk:o,$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,s.jsx)(`img`,{src:t,alt:``}):e.logoInitial})}function G({host:e,faviconSrc:t,onInk:n=!1,center:r=!1,tint:i,ink:a=!1,showFavicon:o=!0}){return e?(0,s.jsxs)(M,{$onInk:n,$center:r,$tint:i,$ink:a,children:[!n&&o&&t?(0,s.jsx)(N,{"aria-hidden":`true`,children:(0,s.jsx)(`img`,{src:t,alt:``})}):null,(0,s.jsx)(`span`,{children:e})]}):null}function K({profile:e,logoSrc:t,brandTheme:n,favicon:r,showIndustry:i=!0}){return(0,s.jsxs)(k,{$align:`flex-start`,children:[(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n}),(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,faviconSrc:r}),i&&e.industry?(0,s.jsx)(M,{children:e.industry}):null]})]})}function q({profile:e,logoSrc:t,brandTheme:n,faviconSrc:r,retail:i=!1,variant:a=`identity-blurb`,ready:o=!0,reveal:c,animate:l=!0}){let u=g(o,c),d=U(e),f=r||t,m=n?.accentSoft||n?.latte||`#EEF2FF`,h=n?.accent||`#4F46E5`,_=(e.tags||[]).filter(t=>t&&t!==e.host).slice(0,3),N=_.length>0?_:e.industry?[e.industry]:[];if(!c&&!o&&a!==`wash-tags`&&a!==`desc-plain`)return(0,s.jsx)(v,{$retail:i,$animate:l,children:(0,s.jsx)(y,{children:(0,s.jsxs)(C,{$gap:14,$pad:`20px`,children:[(0,s.jsx)(x,{style:{width:120,height:24,borderRadius:4}}),(0,s.jsx)(x,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(x,{style:{width:`80%`,height:16,borderRadius:4}})]})})});let q=null;if(a===`identity`)q=(0,s.jsx)(C,{$gap:0,$pad:`20px`,children:(0,s.jsx)(K,{profile:e,logoSrc:t,brandTheme:n,favicon:f})});else if(a===`identity-blurb`)q=(0,s.jsxs)(C,{$gap:14,$pad:`20px`,children:[(0,s.jsx)(K,{profile:e,logoSrc:t,brandTheme:n,favicon:f}),(0,s.jsx)(F,{}),(0,s.jsx)(P,{children:d})]});else if(a===`brand-wash`)q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(w,{$soft:m,$accent:h,$mode:`gradient`,children:(0,s.jsx)(T,{children:(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n,size:52,elevated:!0})})}),(0,s.jsxs)(C,{$gap:10,$pad:`34px 20px 20px`,children:[(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,faviconSrc:f})]}),(0,s.jsx)(P,{children:d})]})]});else if(a===`wash-tags`)q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(w,{$soft:u.wash?m:`#e8e7e6`,$accent:h,$mode:u.wash?`gradient`:`soft`,$tall:!0,children:(0,s.jsx)(T,{$figma:!0,children:u.logo?(0,s.jsx)(p,{children:(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n,size:52,elevated:!0})},`logo`):(0,s.jsx)(x,{style:{width:52,height:52,borderRadius:12}})})}),(0,s.jsxs)(C,{$gap:16,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(A,{children:u.identity?(0,s.jsxs)(p,{$gap:4,children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,faviconSrc:f,showFavicon:!1,ink:!0})]},`identity`):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(x,{style:{width:168,height:24,borderRadius:4}}),(0,s.jsx)(x,{style:{width:108,height:20,borderRadius:4}})]})}),u.blurb?(0,s.jsx)(p,{children:(0,s.jsx)(P,{$ink:!0,children:d})},`blurb`):(0,s.jsxs)(A,{style:{gap:6},children:[(0,s.jsx)(x,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(x,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(x,{style:{width:`68%`,height:16,borderRadius:4}})]}),u.tags&&N.length?(0,s.jsx)(p,{children:(0,s.jsx)(I,{children:N.map(e=>(0,s.jsx)(L,{$neutral:!0,$pill:!0,children:e},e))})},`tags`):(0,s.jsxs)(I,{children:[(0,s.jsx)(x,{style:{width:194,height:20,borderRadius:999}}),(0,s.jsx)(x,{style:{width:64,height:20,borderRadius:999}}),(0,s.jsx)(x,{style:{width:136,height:20,borderRadius:999}})]}),(0,s.jsx)(S,{$visible:u.tags,$pin:!0,children:`AI-generated content from website.`})]})]});else if(a===`desc-plain`)q=(0,s.jsxs)(C,{$gap:16,$pad:`12px`,$spread:!0,children:[(0,s.jsxs)(A,{$gap:16,$full:!0,children:[u.identity?(0,s.jsx)(p,{children:(0,s.jsx)(j,{children:e.brand||`Your business`})},`desc-name`):(0,s.jsx)(x,{style:{width:148,height:24,borderRadius:4}}),u.blurb?(0,s.jsx)(p,{children:(0,s.jsx)(P,{$ink:!0,children:d})},`desc-blurb`):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(x,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(x,{style:{width:`100%`,height:16,borderRadius:4}}),(0,s.jsx)(x,{style:{width:`72%`,height:16,borderRadius:4}})]})]}),u.tags&&N.length?(0,s.jsx)(p,{children:(0,s.jsx)(I,{children:N.map(e=>(0,s.jsx)(L,{$neutral:!0,$pill:!0,children:e},e))})},`desc-tags`):(0,s.jsxs)(I,{children:[(0,s.jsx)(x,{style:{width:64,height:20,borderRadius:999}}),(0,s.jsx)(x,{style:{width:148,height:20,borderRadius:999}}),(0,s.jsx)(x,{style:{width:128,height:20,borderRadius:999}})]}),(0,s.jsx)(S,{$visible:u.tags,$pin:!0,children:`AI-generated summary.`})]});else if(a===`solid-band`)q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(w,{$accent:h,$mode:`solid`,children:(0,s.jsx)(T,{children:(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n,size:52,elevated:!0})})}),(0,s.jsxs)(C,{$gap:10,$pad:`34px 20px 20px`,children:[(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,faviconSrc:f}),e.industry?(0,s.jsx)(M,{children:e.industry}):null]}),(0,s.jsx)(P,{children:d})]})]});else if(a===`solid-field`)q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(C,{$gap:14,$pad:`20px`,$bg:m,children:(0,s.jsxs)(k,{children:[(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n,size:56,elevated:!0}),(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,faviconSrc:f}),e.industry?(0,s.jsx)(M,{children:e.industry}):null]})]})}),(0,s.jsx)(C,{$gap:0,$pad:`16px 20px 20px`,children:(0,s.jsx)(P,{children:d})})]});else if(a===`ink-panel`)q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(O,{$accent:h,children:[(0,s.jsxs)(k,{children:[(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n,size:44,onInk:!0}),(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{$onInk:!0,children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,onInk:!0})]})]}),e.industry?(0,s.jsx)(M,{$onInk:!0,children:e.industry}):null]}),(0,s.jsx)(C,{$gap:0,$pad:`16px 20px 20px`,children:(0,s.jsx)(P,{children:d})})]});else if(a===`logo-hero`)q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(E,{$bg:m,$pad:`36px 20px 28px`,children:(0,s.jsx)(W,{profile:e,logoSrc:t,brandTheme:n,size:80,elevated:!0})}),(0,s.jsxs)(C,{$gap:8,$pad:`18px 20px 20px`,children:[(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(G,{host:e.host,faviconSrc:f})]}),(0,s.jsx)(P,{children:d})]})]});else if(a===`tags-blurb`)q=(0,s.jsxs)(C,{$gap:14,$pad:`20px`,children:[(0,s.jsx)(K,{profile:e,logoSrc:t,brandTheme:n,favicon:f,showIndustry:!1}),_.length?(0,s.jsx)(I,{children:_.map(e=>(0,s.jsx)(L,{$accent:h,$soft:m,children:e},e))}):e.industry?(0,s.jsx)(I,{children:(0,s.jsx)(L,{$accent:h,$soft:m,children:e.industry})}):null,(0,s.jsx)(P,{children:d})]});else if(a===`desc-initial`)q=(0,s.jsxs)(C,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(R,{children:`From your description`}),(0,s.jsxs)(k,{$align:`flex-start`,children:[(0,s.jsx)(W,{profile:e,size:48,elevated:!0}),(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),e.industry?(0,s.jsx)(M,{children:e.industry}):null]})]}),(0,s.jsx)(P,{children:d})]});else if(a===`desc-story`){let t=_.length>0?_:e.industry?[e.industry]:[];q=(0,s.jsxs)(C,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(R,{children:`From your description`}),(0,s.jsx)(j,{children:e.brand||`Your business`}),(0,s.jsx)(P,{children:d}),t.length?(0,s.jsx)(I,{$pinBottom:!0,children:t.map(e=>(0,s.jsx)(L,{$neutral:!0,children:e},e))}):null]})}else if(a===`desc-facts`){let t=[e.industry?{label:`Industry`,value:e.industry}:null,e.subIndustry?{label:`Location`,value:e.subIndustry}:null,_.find(e=>/online|store|shop/i.test(e))?{label:`Channels`,value:_.find(e=>/online|store|shop/i.test(e))}:null].filter(Boolean);q=(0,s.jsxs)(C,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(R,{children:`From your description`}),(0,s.jsx)(j,{children:e.brand||`Your business`}),t.length?(0,s.jsx)(z,{children:t.map(e=>(0,s.jsxs)(B,{children:[(0,s.jsx)(V,{children:e.label}),(0,s.jsx)(H,{children:e.value})]},e.label))}):null,(0,s.jsx)(F,{}),(0,s.jsx)(P,{children:d})]})}else if(a===`desc-tags`){let t=_.length>0?_:e.industry?[e.industry]:[];q=(0,s.jsxs)(C,{$gap:14,$pad:`20px`,$grow:!0,children:[(0,s.jsx)(R,{children:`From your description`}),(0,s.jsxs)(A,{children:[(0,s.jsx)(j,{children:e.brand||`Your business`}),e.industry?(0,s.jsx)(M,{children:e.industry}):null]}),(0,s.jsx)(P,{children:d}),t.length?(0,s.jsx)(I,{$pinBottom:!0,children:t.map(e=>(0,s.jsx)(L,{$neutral:!0,children:e},e))}):null]})}else q=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(D,{$accent:h,$tall:!0}),(0,s.jsxs)(C,{$gap:14,$pad:`18px 20px 20px`,children:[(0,s.jsx)(K,{profile:e,logoSrc:t,brandTheme:n,favicon:f}),(0,s.jsx)(P,{children:d})]})]});return(0,s.jsx)(v,{$retail:i,$animate:l,children:a===`desc-plain`?(0,s.jsx)(b,{children:(0,s.jsx)(y,{$plain:!0,$radius:16,$minHeight:240,children:q})}):a===`wash-tags`?(0,s.jsx)(y,{$radius:24,children:q}):(0,s.jsx)(y,{children:q})})}export{u as n,d as r,q as t};