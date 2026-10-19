import{C as e,S as t,f as n,g as r,l as i,o as a,p as o}from"./StyledButton-BWdti6YB.js";import{i as s}from"./PrototypeToolsGate-D67Xtsp9.js";import{t as c}from"./Button-5q8dCiGW.js";var l=(e,t=!1)=>t?e.iconSizes.md:e.space.md,u=c,d=`forms.input_label`,f=e.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||d}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  vertical-align: middle; /* support label inline with input layout */
  line-height: ${e=>s(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>i({theme:e.theme,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold};

  &[hidden] {
    display: ${e=>e.$isRadio?`inline-block`:`inline`}; /* [1] */
    vertical-align: ${e=>e.$isRadio&&`top`};
    text-indent: ${e=>e.$isRadio&&`-100%`};
    font-size: ${e=>e.$isRadio&&`0`};

    ${e=>!e.$isRadio&&n()};
  }

  ${r};
`,p=e(a).attrs({"data-garden-id":`forms.input_message_icon`})`
  width: ${e=>l(e.theme)};
  height: ${e=>l(e.theme)};

  ${r};
`,m=`forms.input_message`,h=e.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||m}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: inline-block;
  position: relative;
  vertical-align: middle; /* support message inline with input layout */

  ${({theme:e,$validation:n})=>{let r=e.fontSizes.sm,i=s(e.iconSizes.md,e.fontSizes.sm),a=`${e.space.base}px`,c=n?o(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return t`
    padding-${e.rtl?`right`:`left`}: ${c};
    line-height: ${i};
    font-size: ${r};

    ${f}:not([hidden]) + & {
      margin-top: ${a};
    }
  `}};

  ${({theme:e,$validation:n})=>{let r;return r=n===`error`?`foreground.danger`:n===`success`?`foreground.success`:n===`warning`?`foreground.warning`:`foreground.subtle`,t`
    color: ${i({theme:e,variable:r})};
  `}};

  & ${p} {
    position: absolute;
    top: -1px;
    ${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${f}:not([hidden]) + & {
    display: block;
  }

  ${r};
`,g=`forms.input_hint`,_=e.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||g}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: block;
  vertical-align: middle; /* support hint inline with input layout */
  line-height: ${e=>s(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>i({theme:e.theme,variable:`foreground.subtle`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${r};
`,v=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='96'%20height='96'%20viewBox='0%200%2096%2096'%20fill='none'%20role='img'%20aria-label='Swift%20Finance'%3e%3cdefs%3e%3clinearGradient%20id='sf-bg'%20x1='12'%20y1='8'%20x2='84'%20y2='88'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%235B4FCF'/%3e%3cstop%20offset='1'%20stop-color='%234338CA'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='96'%20height='96'%20rx='22'%20fill='url(%23sf-bg)'/%3e%3cpath%20d='M58%2028H38c-6.6%200-12%204.5-12%2010.5%200%205.2%203.6%209.2%209%2010.8l14%204.2c2.4.7%204%202.4%204%204.5%200%202.8-2.4%205-5.5%205H34v8h25.5c7.2%200%2013-5.2%2013-11.5%200-5.8-4-10.2-10-12l-14-4.2c-2.2-.6-3.5-2.2-3.5-4.2%200-2.5%202.1-4.6%204.8-4.6H58V28z'%20fill='%23fff'%20/%3e%3c/svg%3e`,y=``+new URL(`joes-coffee-cover-5xy3CllZ.png`,import.meta.url).href,b=``+new URL(`joes-coffee-logo-PtJ0f7eV.png`,import.meta.url).href;export{h as a,u as c,_ as i,l,y as n,p as o,v as r,f as s,b as t};