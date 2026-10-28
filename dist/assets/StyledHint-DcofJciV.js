import{S as e,c as t,d as n,f as r,h as i,o as a,r as o,x as s}from"./PrototypeToolsGate-DCQQruGL.js";var c=(e,t=!1)=>t?e.iconSizes.md:e.space.md,l=`forms.input_label`,u=e.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||l}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  vertical-align: middle; /* support label inline with input layout */
  line-height: ${e=>a(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>t({theme:e.theme,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold};

  &[hidden] {
    display: ${e=>e.$isRadio?`inline-block`:`inline`}; /* [1] */
    vertical-align: ${e=>e.$isRadio&&`top`};
    text-indent: ${e=>e.$isRadio&&`-100%`};
    font-size: ${e=>e.$isRadio&&`0`};

    ${e=>!e.$isRadio&&n()};
  }

  ${i};
`,d=e(o).attrs({"data-garden-id":`forms.input_message_icon`})`
  width: ${e=>c(e.theme)};
  height: ${e=>c(e.theme)};

  ${i};
`,f=`forms.input_message`,p=e.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||f}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: inline-block;
  position: relative;
  vertical-align: middle; /* support message inline with input layout */

  ${({theme:e,$validation:t})=>{let n=e.fontSizes.sm,i=a(e.iconSizes.md,e.fontSizes.sm),o=`${e.space.base}px`,c=t?r(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return s`
    padding-${e.rtl?`right`:`left`}: ${c};
    line-height: ${i};
    font-size: ${n};

    ${u}:not([hidden]) + & {
      margin-top: ${o};
    }
  `}};

  ${({theme:e,$validation:n})=>{let r;r=n===`error`?`foreground.danger`:n===`success`?`foreground.success`:n===`warning`?`foreground.warning`:`foreground.subtle`;let i=t({theme:e,variable:r});return s`
    color: ${i};
  `}};

  & ${d} {
    position: absolute;
    top: -1px;
    ${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${u}:not([hidden]) + & {
    display: block;
  }

  ${i};
`,m=`forms.input_hint`,h=e.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||m}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: block;
  vertical-align: middle; /* support hint inline with input layout */
  line-height: ${e=>a(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>t({theme:e.theme,variable:`foreground.subtle`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${i};
`;export{c as a,u as i,p as n,d as r,h as t};