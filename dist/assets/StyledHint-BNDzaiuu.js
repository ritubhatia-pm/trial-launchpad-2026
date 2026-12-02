import{a as e,i as t}from"./jsx-runtime-CVKsFo_p.js";import{a as n,c as r,f as i,l as a,t as o}from"./StyledBaseIcon-C3jGMBjN.js";import{t as s}from"./getLineHeight-BlAB3TMh.js";import{t as c}from"./createSizedIcon-BqDzfzL5.js";var l=`forms.input_label`,u=e.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||l}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  vertical-align: middle; /* support label inline with input layout */
  line-height: ${e=>s(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>n({theme:e.theme,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold};

  &[hidden] {
    display: ${e=>e.$isRadio?`inline-block`:`inline`}; /* [1] */
    vertical-align: ${e=>e.$isRadio&&`top`};
    text-indent: ${e=>e.$isRadio&&`-100%`};
    font-size: ${e=>e.$isRadio&&`0`};

    ${e=>!e.$isRadio&&r()};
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

  ${({theme:e,$validation:n})=>{let r=e.fontSizes.sm,i=s(e.iconSizes.md,e.fontSizes.sm),o=`${e.space.base}px`,c=n?a(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return t`
    padding-${e.rtl?`right`:`left`}: ${c};
    line-height: ${i};
    font-size: ${r};

    ${u}:not([hidden]) + & {
      margin-top: ${o};
    }
  `}};

  ${({theme:e,$validation:r})=>{let i;i=r===`error`?`foreground.danger`:r===`success`?`foreground.success`:r===`warning`?`foreground.warning`:`foreground.subtle`;let a=n({theme:e,variable:i});return t`
    color: ${a};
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
  line-height: ${e=>s(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>n({theme:e.theme,variable:`foreground.subtle`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${i};
`;export{u as i,p as n,d as r,h as t};