import{A as e,C as t,O as n,_ as r,b as i,i as a,l as o,m as s,n as c,o as l,p as u,u as d,w as f}from"./StyledButton-DxG7bmeN.js";var p=e(n()),m=e(i()),h=[`small`,`medium`,`large`],g=(0,p.createContext)(void 0),_=()=>(0,p.useContext)(g),v=({isRotated:e,...t})=>p.createElement(a,Object.assign({$position:`start`,$isRotated:e},t));v.displayName=`Button.StartIcon`;var y=v,b=({isRotated:e,...t})=>p.createElement(a,Object.assign({$position:`end`,$isRotated:e},t));b.displayName=`Button.EndIcon`;var x=b,S=(0,p.forwardRef)(({focusInset:e,isBasic:t,isDanger:n,isLink:r,isNeutral:i,isPill:a,isPrimary:o,isStretched:s,size:l=`medium`,type:u=`button`,...d},f)=>{let m=_();return p.createElement(c,Object.assign({},d,{type:u,$focusInset:e||m,$isBasic:t,$isDanger:n,$isLink:r,$isNeutral:i,$isPill:a,$isPrimary:o,$isStretched:s,$isUnderlined:r,$size:l,ref:f}))});S.displayName=`Button`,S.propTypes={focusInset:m.default.bool,isBasic:m.default.bool,isDanger:m.default.bool,isLink:m.default.bool,isNeutral:m.default.bool,isPill:m.default.bool,isPrimary:m.default.bool,isStretched:m.default.bool,size:m.default.oneOf(h)};var C=S;C.EndIcon=x,C.StartIcon=y;var w=(e,t=!1)=>t?e.iconSizes.md:e.space.md,T=C,E=`forms.input_label`,D=f.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||E}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  vertical-align: middle; /* support label inline with input layout */
  line-height: ${e=>o(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>d({theme:e.theme,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold};

  &[hidden] {
    display: ${e=>e.$isRadio?`inline-block`:`inline`}; /* [1] */
    vertical-align: ${e=>e.$isRadio&&`top`};
    text-indent: ${e=>e.$isRadio&&`-100%`};
    font-size: ${e=>e.$isRadio&&`0`};

    ${e=>!e.$isRadio&&u()};
  }

  ${r};
`,O=f(l).attrs({"data-garden-id":`forms.input_message_icon`})`
  width: ${e=>w(e.theme)};
  height: ${e=>w(e.theme)};

  ${r};
`,k=`forms.input_message`,A=f.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||k}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: inline-block;
  position: relative;
  vertical-align: middle; /* support message inline with input layout */

  ${({theme:e,$validation:n})=>{let r=e.fontSizes.sm,i=o(e.iconSizes.md,e.fontSizes.sm),a=`${e.space.base}px`,c=n?s(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return t`
    padding-${e.rtl?`right`:`left`}: ${c};
    line-height: ${i};
    font-size: ${r};

    ${D}:not([hidden]) + & {
      margin-top: ${a};
    }
  `}};

  ${({theme:e,$validation:n})=>{let r;return r=n===`error`?`foreground.danger`:n===`success`?`foreground.success`:n===`warning`?`foreground.warning`:`foreground.subtle`,t`
    color: ${d({theme:e,variable:r})};
  `}};

  & ${O} {
    position: absolute;
    top: -1px;
    ${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${D}:not([hidden]) + & {
    display: block;
  }

  ${r};
`,j=`forms.input_hint`,M=f.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||j}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: block;
  vertical-align: middle; /* support hint inline with input layout */
  line-height: ${e=>o(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>d({theme:e.theme,variable:`foreground.subtle`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${r};
`;export{T as a,h as c,D as i,A as n,w as o,O as r,_ as s,M as t};