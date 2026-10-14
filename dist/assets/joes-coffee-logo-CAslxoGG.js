import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{At as t,Bt as n,Ct as r,Et as i,Ft as a,It as o,J as s,K as c,Lt as l,Mt as u,Nt as d,St as f,Tt as p,Vt as m,X as h,_t as g,at as _,bt as v,gt as y,kt as b,ot as x,q as S,st as C,vt as w,wt as T,xt as ee,yt as te}from"./LaunchpadMainContent-BKNojq0D.js";import{t as E}from"./Progress-CXIR0sBk.js";var D=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=T(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function ne(e,n,r){let i,a,o,s=r&&r.breakpoints?r.breakpoints:t.breakpoints;if(typeof n==`string`?e===`up`?a=s[n]:e===`down`?n===`xl`?a=t.breakpoints.xs:o=D(s,n):e===`only`&&(a=s[n],o=D(s,n)):e===`between`&&(a=s[n[0]],o=D(s,n[1])),a)i=`@media (min-width: ${a})`,o&&(i=`${i} and (max-width: ${o})`);else if(o)i=`@media (max-width: ${o})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${n}'.`);return i}var O=e(m()),re=e=>{let[t,n]=(0,O.useState)();return(0,O.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},k=e(u()),A=[`small`,`medium`,`large`],ie=`buttons.icon_button`,ae=({theme:e})=>{let t={theme:e,variable:`foreground.subtle`};return a([`color:`,`;&:hover{color:`,`;}&:active,&[aria-pressed='true'],&[aria-pressed='mixed']{color:`,`;}`],f(t),f({...t,dark:{offset:-100},light:{offset:100}}),f({...t,dark:{offset:-200},light:{offset:200}}))},oe=o(_).attrs(e=>{let t=e[`data-garden-id`];return{"data-garden-id":t&&t!==`buttons.button`?t:ie,"data-garden-version":`9.16.1`}}).withConfig({displayName:`StyledIconButton`,componentId:`sc-1t0ughp-0`})([``,`;& `,`{`,`}`,`;`],e=>{let t=x(e);return a([`border:`,`;padding:0;width:`,`;min-width:`,`;`,`;&:disabled{background-color:`,`;}`],e.$isBasic&&`none`,t,t,e.$isBasic&&!(e.$isPrimary||e.$isDanger||e.disabled)&&ae(e),!e.$isPrimary&&`transparent`)},C,e=>{let t=e.theme.iconSizes.md;return a([`width:`,`;height:`,`;& > svg{transition:opacity 0.15s ease-in-out;}`],t,t)},b),se=(0,O.createContext)(void 0),ce=()=>(0,O.useContext)(se),le=({isRotated:e,...t})=>O.createElement(C,Object.assign({$position:`start`,$isRotated:e},t));le.displayName=`Button.StartIcon`;var ue=le,de=({isRotated:e,...t})=>O.createElement(C,Object.assign({$position:`end`,$isRotated:e},t));de.displayName=`Button.EndIcon`;var fe=de,j=(0,O.forwardRef)(({focusInset:e,isBasic:t,isDanger:n,isLink:r,isNeutral:i,isPill:a,isPrimary:o,isStretched:s,size:c=`medium`,type:l=`button`,...u},d)=>{let f=ce();return O.createElement(_,Object.assign({},u,{type:l,$focusInset:e||f,$isBasic:t,$isDanger:n,$isLink:r,$isNeutral:i,$isPill:a,$isPrimary:o,$isStretched:s,$isUnderlined:r,$size:c,ref:d}))});j.displayName=`Button`,j.propTypes={focusInset:k.default.bool,isBasic:k.default.bool,isDanger:k.default.bool,isLink:k.default.bool,isNeutral:k.default.bool,isPill:k.default.bool,isPrimary:k.default.bool,isStretched:k.default.bool,size:k.default.oneOf(A)};var pe=j;pe.EndIcon=fe,pe.StartIcon=ue;var M=(0,O.forwardRef)(({children:e,focusInset:t,isBasic:n=!0,isDanger:r,isNeutral:i,isPill:a=!0,isPrimary:o,isRotated:s,size:c=`medium`,type:l=`button`,...u},d)=>{let f=ce();return O.createElement(oe,Object.assign({},u,{type:l,$isBasic:n,$isDanger:r,$isNeutral:i,$isPill:a,$isPrimary:o,$size:c,$focusInset:t||f,ref:d}),O.createElement(C,{$isRotated:s},e))});M.displayName=`IconButton`,M.propTypes={focusInset:k.default.bool,isBasic:k.default.bool,isDanger:k.default.bool,isNeutral:k.default.bool,isPill:k.default.bool,isPrimary:k.default.bool,isRotated:k.default.bool,size:k.default.oneOf(A)},d([`0%{transform:translate(0,5px);}3%{transform:translate(1px,-5px);}6%{transform:translate(3px,-15px);}8%{transform:translate(5px,-18px);}9%{transform:translate(7px,-21px);}11%{transform:translate(8px,-22px);}13%{transform:translate(9px,-23px);}16%{transform:translate(12px,-25px);}18%{transform:translate(13px,-26px);}23%{transform:translate(18px,-26px);}24%{transform:translate(19px,-25px);}28%{transform:translate(22px,-23px);}31%{transform:translate(24px,-21px);}33%{transform:translate(26px,-18px);}34%{transform:translate(28px,-14px);}36%{transform:translate(29px,-12px);}38%{transform:translate(30px,-5px);}39%{transform:translate(31px,5px);}54%{transform:translate(31px,3px);}59%{transform:translate(33px);}61%{transform:translate(43px);}63%{transform:translate(48px);}64%{transform:translate(51px);}66%{transform:translate(53px);}68%{transform:translate(55px);}69%{transform:translate(57px);}76%{transform:translate(60px);}81%{transform:translate(61px);}83%,100%{transform:translate(62px);}`]),d([`4%{transform:translate(0);}6%{transform:translate(-1px);}8%{transform:translate(-2px);}9%{transform:translate(-5px);}11%{transform:translate(-7px);}13%{transform:translate(-12px);}14%{transform:translate(-17px);}16%{transform:translate(-19px);}18%{transform:translate(-22px);}19%{transform:translate(-25px);}21%{transform:translate(-26px);}23%{transform:translate(-27px);}24%{transform:translate(-28px);}26%{transform:translate(-29px);}29%{transform:translate(-30px);}33%,89%{transform:translate(-31px);}91%{transform:translate(-31px,1px);}94%{transform:translate(-31px,2px);}98%{transform:translate(-31px,3px);}99%{transform:translate(-31px,4px);}100%{transform:translate(-31px,5px);}`]),d([`39%{transform:translate(0);}44%{transform:translate(0,1px);}46%{transform:translate(0,2px);}48%{transform:translate(0,3px);}49%{transform:translate(0,4px);}51%{transform:translate(0,5px);}53%{transform:translate(-1px,-6px);}54%{transform:translate(-2px,-13px);}56%{transform:translate(-3px,-15px);}58%{transform:translate(-5px,-19px);}59%{transform:translate(-7px,-21px);}61%{transform:translate(-8px,-22px);}63%{transform:translate(-9px,-24px);}64%{transform:translate(-11px,-25px);}66%{transform:translate(-12px,-26px);}74%{transform:translate(-19px,-26px);}76%{transform:translate(-20px,-25px);}78%{transform:translate(-22px,-24px);}81%{transform:translate(-24px,-21px);}83%{transform:translate(-26px,-19px);}84%{transform:translate(-28px,-15px);}86%{transform:translate(-29px,-13px);}88%{transform:translate(-30px,-6px);}89%{transform:translate(-31px,5px);}91%{transform:translate(-31px,4px);}93%{transform:translate(-31px,3px);}94%{transform:translate(-31px,2px);}98%{transform:translate(-31px,1px);}100%{transform:translate(-31px);}`]);var me=d([`0%{visibility:hidden;}1%{visibility:visible;}100%{visibility:visible;}`]),he=o.div.attrs({"data-garden-id":`loaders.loading_placeholder`,"data-garden-version":`9.16.1`,role:`progressbar`}).withConfig({displayName:`StyledLoadingPlaceholder`,componentId:`sc-x3bwsx-0`})([`display:inline-block;`,`;`,``],({$width:e=`1em`,$height:t=`0.9em`,$fontSize:n})=>{let[r,i]=T(n),o;return o=i===void 0?n:`${r}${i===``?`px`:i}`,a([`width:`,`;height:`,`;font-size:`,`;`],e,t,o)},b),ge=`loaders.skeleton`,_e=d([`0%,60%{opacity:0;}100%{opacity:1;}`]),ve=d([`0%{transform:translateX(-100%);}100%{transform:translateX(100%);}`]),ye=d([`0%{transform:translateX(100%);}100%{transform:translateX(-100%)}`]),be=({theme:e,$isLight:t})=>{let n;return n=f(t?{theme:e,hue:`white`,transparency:e.opacity[200]}:{theme:e,transparency:e.opacity[200],light:{hue:`neutralHue`,shade:700},dark:{hue:`white`}}),n},xe=o.div.attrs({"data-garden-id":ge,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledSkeleton`,componentId:`sc-1raozze-0`})([`display:inline-block;position:relative;animation:`,` 750ms linear;border-radius:`,`;background-color:`,`;width:`,`;height:`,`;overflow:hidden;line-height:`,`;&::before{position:absolute;top:0;width:1000px;height:100%;content:'';`,` `,`}`,`;`],_e,e=>e.theme.borderRadii.md,be,e=>e.$width,e=>e.$height,e=>v(e.theme.fontSizes.sm,e.theme.space.base*5),({theme:e})=>e.rtl?a([`animation:`,` 1.5s ease-in-out 300ms infinite;`],ye):a([`animation:`,` 1.5s ease-in-out 300ms infinite;`],ve),e=>a([`background-image:linear-gradient( `,`,transparent,`,`,transparent );`],e.theme.rtl?`-45deg`:`45deg`,be),b),Se=o.circle.attrs(e=>({cx:40,cy:40,r:34,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:e.$strokeWidthValue,strokeDasharray:`${e.$dasharrayValue} 250`,transform:e.transform})).withConfig({displayName:`StyledSpinnerCircle`,componentId:`sc-o4kd70-0`})([``]),Ce=o.svg.attrs(e=>({"data-garden-version":`9.16.1`,xmlns:`http://www.w3.org/2000/svg`,focusable:`false`,viewBox:`0 0 ${e.$width} ${e.$height}`,role:`img`})).withConfig({displayName:`StyledSVG`,componentId:`sc-1xtc3kx-0`})([``,`;`,`;`,`;`,`;`],({$containerWidth:e=`1em`,$containerHeight:t=`0.9em`,$fontSize:n=`inherit`})=>{let[r,i]=T(n),o;return o=i===void 0?n:`${r}${i===``?`px`:i}`,a([`width:`,`;height:`,`;font-size:`,`;`],e,t,o)},({theme:e,$color:t=`inherit`})=>a([`color:`,`;`],ee({theme:e,value:t})),b,({$delayShow:e})=>{if(e&&e!==0)return a([`animation:`,` 1ms `,`ms linear 1 forwards;visibility:hidden;`],me,e)}),we=(0,O.forwardRef)(({width:e=`100%`,height:t=`100%`,isLight:n,...r},i)=>O.createElement(xe,Object.assign({ref:i,$isLight:n,$width:e,$height:t},r),`\xA0`));we.displayName=`Skeleton`,we.propTypes={width:k.default.string,height:k.default.string,isLight:k.default.bool};var Te=function(e){let{duration:t=1250,delayMS:n=750,loop:r=!0}=e===void 0?{}:e,[i,a]=(0,O.useState)(0),[o,s]=(0,O.useState)(!1);return(0,O.useLayoutEffect)(()=>{let e,i,o,c=!1,l=()=>{c||(e=requestAnimationFrame(u))},u=()=>{a(Date.now()-i),l()},d=()=>{c||(o=setTimeout(()=>{cancelAnimationFrame(e),a(Date.now()-i),r&&d()},t),i=Date.now(),s(!0),l())},f=setTimeout(d,n);return()=>{c=!0,clearTimeout(f),clearTimeout(o),cancelAnimationFrame(e)}},[t,n,r]),{elapsed:Math.min(1,i/t),delayMS:n,delayComplete:o}},Ee=e=>{let{children:t,render:n=t,...r}=e;return O.createElement(O.Fragment,null,n(Te(r)))};Ee.defaultProps={duration:1250,delayMS:750,loop:!0},Ee.propTypes={children:k.default.func,render:k.default.func,duration:k.default.number,loop:k.default.bool,delayMS:k.default.number};var De={0:6,14:5,26:4,36:3,46:2,58:3,70:4,80:5,91:6},Oe={0:-90,8:-81,36:-30,41:-18,44:-8,48:0,55:22,63:53,64:62,66:67,68:78,69:90,71:99,73:112,74:129,76:138,78:159,79:180,81:190,83:207,84:221,86:226,88:235,90:243,99:270},ke={0:0,13:2,26:13,53:86,58:90,63:89,64:88,66:86,68:83,69:81,71:76,73:70,74:62,76:58,78:47,79:37,81:31,83:23,84:16,88:10,89:7,98:1,99:0},Ae=`loaders.spinner`,je=100,N=(e,t)=>Object.entries(e).reduce((e,n,r,i)=>{let[a,o]=n,[s,c]=i[r+1]||[je,i[0][1]],l=parseInt(s,10)-parseInt(a,10),u=t/(je-1)*l,d=o;e[a]=o;for(let n=0;n<l;n++)d+=(c-d)*(16.666666666666668/u),u=t/(je-1)*(l-n),e[parseInt(a,10)+n+1]=d;return e[s]=c,e},{}),P=(0,O.forwardRef)(({size:e=`inherit`,duration:t=1250,color:n=`inherit`,delayMS:r=750,...i},a)=>{let o=N(De,t),s=N(Oe,t),c=N(ke,t),{elapsed:l,delayComplete:u}=Te({duration:t,delayMS:r}),d=(l*100).toFixed(0),f=o[d],p=s[d],m=c[d];return!u&&r!==0?O.createElement(he,{$width:`1em`,$height:`1em`,$fontSize:e},`\xA0`):O.createElement(Ce,Object.assign({$color:n,$containerHeight:`1em`,$containerWidth:`1em`,$fontSize:e,"data-garden-id":Ae,$height:80,ref:a,$width:80},i),O.createElement(Se,{$dasharrayValue:m,$strokeWidthValue:f,transform:`rotate(${p}, ${80/2}, ${80/2})`}))});P.displayName=`Spinner`,P.propTypes={size:k.default.any,duration:k.default.number,color:k.default.string,delayMS:k.default.number};var F=(e,t=!1)=>t?e.iconSizes.md:e.space.md,I=y(),Me=(0,O.forwardRef)((e,t)=>(0,I.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,I.jsx)(`path`,{fill:`currentColor`,d:`M14.827 5.244a.834.834 0 0 1 1.179 1.179l-7.917 7.916a.833.833 0 0 1-1.178 0l-2.917-2.916a.834.834 0 0 1 1.179-1.179L7.5 12.571z`})})),Ne=pe,Pe=M,Fe=e(n());function Ie(e){return e&&e.ownerDocument||document}var Le=(0,O.createContext)(void 0),L=()=>(0,O.useContext)(Le),Re=(0,O.createContext)(void 0),R=()=>(0,O.useContext)(Re),ze=`forms.input_label`,z=o.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||ze}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  vertical-align: middle; /* support label inline with input layout */
  line-height: ${e=>v(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>f({theme:e.theme,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.$isRegular?e.theme.fontWeights.regular:e.theme.fontWeights.semibold};

  &[hidden] {
    display: ${e=>e.$isRadio?`inline-block`:`inline`}; /* [1] */
    vertical-align: ${e=>e.$isRadio&&`top`};
    text-indent: ${e=>e.$isRadio&&`-100%`};
    font-size: ${e=>e.$isRadio&&`0`};

    ${e=>!e.$isRadio&&p()};
  }

  ${b};
`,Be=`forms.radio_label`,Ve=e=>{let t=e.theme.space.base*4,n=t+e.theme.space.base*2,r=e.theme.space.base*5;return a`
    padding-${e.theme.rtl?`right`:`left`}: ${n}px;

    &[hidden] {
      padding-${e.theme.rtl?`right`:`left`}: ${t}px;
      height: ${r}px;
      line-height: ${r}px;
    }
  `},B=o(z).attrs({"data-garden-id":Be,$isRadio:!0})`
  display: inline-block; /* [1] */
  position: relative;
  cursor: pointer;

  ${e=>Ve(e)};

  ${b};
`,He=o(g).attrs({"data-garden-id":`forms.input_message_icon`})`
  width: ${e=>F(e.theme)};
  height: ${e=>F(e.theme)};

  ${b};
`,Ue=`forms.input_message`,V=o.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||Ue}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: inline-block;
  position: relative;
  vertical-align: middle; /* support message inline with input layout */

  ${({theme:e,$validation:t})=>{let n=e.fontSizes.sm,r=v(e.iconSizes.md,e.fontSizes.sm),o=`${e.space.base}px`,s=t?i(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return a`
    padding-${e.rtl?`right`:`left`}: ${s};
    line-height: ${r};
    font-size: ${n};

    ${z}:not([hidden]) + & {
      margin-top: ${o};
    }
  `}};

  ${({theme:e,$validation:t})=>{let n;return n=t===`error`?`foreground.danger`:t===`success`?`foreground.success`:t===`warning`?`foreground.warning`:`foreground.subtle`,a`
    color: ${f({theme:e,variable:n})};
  `}};

  & ${He} {
    position: absolute;
    top: -1px;
    ${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${z}:not([hidden]) + & {
    display: block;
  }

  ${b};
`,We=o.input.attrs({"data-garden-id":`forms.radio`,type:`radio`})`
  /* hide <input> but retain accessiblity */
  position: absolute;
  opacity: 0;
  margin: 0;

  & ~ ${B}::before {
    position: absolute;
    ${e=>e.theme.rtl?`right`:`left`}: 0;
    /* prettier-ignore */
    transition:
      border-color .25s ease-in-out,
      box-shadow .1s ease-in-out,
      background-color .25s ease-in-out,
      color .25s ease-in-out;
    border-radius: 50%;
    background-repeat: no-repeat;
    background-position: center;
    content: '';
  }

  & ~ ${B} > svg {
    position: absolute;
  }

  ${({theme:e,$isCompact:t})=>{let n=`${e.space.base*5}px`,r=`${e.space.base*4}px`,o=i(`(${n} - ${r}) / 2`),s=e.iconSizes.sm,c=i(`(${r} - ${s}) / 2`),l=i(`${c} + ${o}`),u=`${e.space.base*(t?1:2)}px`;return a`
    top: ${o};
    width: ${r};
    height: ${r};

    & ~ ${B}::before {
      top: ${o};
      border: ${e.borders.sm};
      background-size: ${e.iconSizes.sm};
      width: ${r};
      height: ${r};
      box-sizing: border-box;
    }

    & ~ ${B} > svg {
      top: ${l};
      ${e.rtl?`right`:`left`}: ${c};
      width: ${s};
      height: ${s};
    }

    && ~ ${B} ~ ${V} {
      margin-top: ${u};
    }
  `}};

  &:focus ~ ${B}::before {
    outline: none;
  }

  & ~ ${B}:active::before {
    /* prettier-ignore */
    transition:
      border-color 0.1s ease-in-out,
      background-color 0.1s ease-in-out,
      color 0.1s ease-in-out;
  }

  ${({theme:e})=>{let t=f({theme:e,variable:`border.emphasis`}),n=f({theme:e,variable:`background.default`}),r=f({theme:e,variable:`foreground.onEmphasis`}),i={theme:e,variable:`background.primaryEmphasis`},o={theme:e,variable:`border.primaryEmphasis`},s=f({...i,transparency:e.opacity[100]}),c=f(o),l=c,u=f({...i,transparency:e.opacity[200]}),d=l,p=f(i),m=l,h={dark:{offset:-100},light:{offset:100}},g={dark:{offset:-200},light:{offset:200}},_=f({...i,...h}),v=f({...o,...h}),y=f({...i,...g}),b=f({...o,...g}),x=f({theme:e,variable:`background.disabled`,transparency:e.opacity[300]});return a`
    & ~ ${B}::before {
      border-color: ${t};
      background-color: ${n};
    }

    & ~ ${B} > svg {
      color: ${r};
    }

    & ~ ${B}:hover::before {
      border-color: ${c};
      background-color: ${s};
    }

    ${w({theme:e,styles:{borderColor:l},selector:`&:focus-visible ~ ${B}::before`})}

    & ~ ${B}:active::before {
      border-color: ${d};
      background-color: ${u};
    }

    &:checked ~ ${B}::before {
      border-color: ${m};
      background-color: ${p};
    }

    &:enabled:checked ~ ${B}:hover::before {
      border-color: ${v};
      background-color: ${_};
    }

    &:enabled:checked ~ ${B}:active::before {
      border-color: ${b};
      background-color: ${y};
    }

    &:disabled ~ ${B}::before {
      border-color: transparent;
      background-color: ${x};
    }
  `}};

  &:disabled ~ ${B} {
    cursor: default;
  }

  ${b};
`,H=o(B).attrs({"data-garden-id":`forms.checkbox_label`})`
  ${b};
`,Ge=o(We).attrs({"data-garden-id":`forms.checkbox`,type:`checkbox`})`
  & ~ ${H}::before {
    border-radius: ${e=>e.theme.borderRadii.md};
  }

  ${({theme:e})=>{let t={theme:e,variable:`background.primaryEmphasis`},n={theme:e,variable:`border.primaryEmphasis`},r=f(t),i=f(n),o={dark:{offset:-100},light:{offset:100}},s={dark:{offset:-200},light:{offset:200}},c=f({...t,...o}),l=f({...n,...o}),u=f({...t,...s});return a`
    &:indeterminate ~ ${H}::before {
      border-color: ${i};
      background-color: ${r};
    }

    &:enabled:indeterminate ~ ${H}:hover::before {
      border-color: ${l};
      background-color: ${c};
    }

    &:enabled:indeterminate ~ ${H}:active::before {
      border-color: ${f({...n,...s})};
      background-color: ${u};
    }

    &:disabled:indeterminate ~ ${H}::before {
      border-color: transparent;
      background-color: ${f({theme:e,variable:`background.disabled`,transparency:e.opacity[300]})};
    }
  `}};

  ${b};
`,Ke=(0,O.createContext)(void 0),qe=()=>(0,O.useContext)(Ke),Je=`forms.input_hint`,U=o.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||Je}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: block;
  vertical-align: middle; /* support hint inline with input layout */
  line-height: ${e=>v(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>f({theme:e.theme,variable:`foreground.subtle`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${b};
`,Ye=`forms.input`,Xe=e=>e===`warning`||e===`error`,Ze=o.input.attrs(e=>({"data-garden-id":Ye,"aria-invalid":Xe(e.$validation)}))`
  appearance: none;
  /* prettier-ignore */
  transition:
    border-color 0.25s ease-in-out,
    box-shadow 0.1s ease-in-out,
    background-color 0.25s ease-in-out,
    color 0.25s ease-in-out,
    z-index 0.25s ease-in-out;
  direction: ${e=>e.theme.rtl&&`rtl`};
  border: ${e=>e.$isBare?`none`:e.theme.borders.sm};
  border-radius: ${e=>e.$isBare?`0`:e.theme.borderRadii.md};
  width: 100%; /* vs. display: block to limit mouse interaction area */
  box-sizing: border-box;
  vertical-align: middle; /* support inline label */
  font-family: inherit;

  &::-ms-browse {
    border-radius: ${e=>e.theme.borderRadii.sm};
  }

  &::-ms-clear,
  &::-ms-reveal {
    display: none; /* remove clear button and password reveal in IE */
  }

  &::-moz-color-swatch {
    border: none;
    border-radius: ${e=>e.theme.borderRadii.sm};
  }

  &::-webkit-color-swatch {
    border: none;
    border-radius: ${e=>e.theme.borderRadii.sm};
  }

  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  &::-webkit-clear-button,
  &::-webkit-inner-spin-button,
  &::-webkit-search-cancel-button,
  &::-webkit-search-results-button {
    display: none; /* remove non-standard browser features */
  }

  &::-webkit-datetime-edit {
    direction: ${e=>e.theme.rtl&&`rtl`};
    line-height: 1;
  }

  &::-webkit-calendar-picker-indicator {
    border-radius: 100%;
  }

  &:invalid {
    box-shadow: none; /* prevent FireFox validation styling */
  }

  &[type='file']::-ms-value {
    display: none; /* remove file entry in IE */
  }

  /* stylelint-disable-next-line */
  @media screen and (min--moz-device-pixel-ratio: 0) {
    &[type='number'] {
      appearance: textfield; /* remove number spinner in FireFox */
    }
  }

  ${({theme:e,$isBare:t,$isCompact:n})=>{let o=e.fontSizes.md,s=`${e.space.base*3}px`,c,l,u,d;n?(c=`${e.space.base*8}px`,l=`${e.space.base*1.5}px`,u=i(`${e.fontSizes.sm} - 1`),d=`${e.space.base*6}px`):(c=`${e.space.base*10}px`,l=`${e.space.base*2.5}px`,u=e.fontSizes.sm,d=`${e.space.base*7}px`);let f=i(`${c} - (${l} * 2) - (${e.borderWidths.sm} * 2)`),p=t?`0`:`${r(l,o)} ${r(s,o)}`,m=i(`(${f} - ${d}) / 2`),h=i(`${l} + ${m} - ${s}`),g=`${e.space.base*5}px`,_=e.iconSizes.md;return a`
    padding: ${p};
    min-height: ${t?`1em`:c};
    line-height: ${v(f,o)};
    font-size: ${o};

    &::-ms-browse {
      font-size: ${u};
    }

    &[type='date'],
    &[type='datetime-local'],
    &[type='file'],
    &[type='month'],
    &[type='time'],
    &[type='week'] {
      max-height: ${c};
    }

    &[type='file'] {
      line-height: 1; /* align file prompt text */
    }

    @supports (-ms-ime-align: auto) {
      &[type='color'] {
        padding: ${n?`0 2px`:`1px 3px`}; /* correct color swatch size for Edge */
      }
    }

    &::-moz-color-swatch {
      margin-top: ${m};
      margin-left: ${h};
      width: calc(100% + ${i(`${h} * -2`)});
      height: ${d};
    }

    &::-webkit-calendar-picker-indicator {
      background-position: center;
      background-size: ${_};
      padding: 0;
      width: ${g};
      height: ${g};
    }

    &::-webkit-color-swatch {
      margin: ${m} ${h};
    }

    ${z}:not([hidden]) + &&,
    ${U} + &&,
    ${V} + &&,
    && + ${U},
    && ~ ${V} {
      margin-top: ${e.space.base*(n?1:2)}px;
    }
  `}};

  ${({theme:e,$isBare:t,$isHovered:n,$focusInset:r,$validation:i})=>{let o=f({theme:e,variable:`foreground.default`}),s=t?`transparent`:f({theme:e,variable:`background.default`}),c,l,u,d;i?(i===`success`?u=`border.successEmphasis`:i===`warning`?u=`border.warningEmphasis`:i===`error`&&(u=`border.dangerEmphasis`),c=f({theme:e,variable:u}),l=c,d=c):(c=f({theme:e,variable:`border.default`,dark:{offset:-100},light:{offset:100}}),u=`border.primaryEmphasis`,l=f({theme:e,variable:u}),d=l);let p=t?void 0:f({theme:e,variable:`background.disabled`}),m=f({theme:e,variable:`border.disabled`}),h=f({theme:e,variable:`foreground.disabled`}),g=h,_=p,v=`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" focusable="false" viewBox="0 0 16 16" aria-hidden="true" color="${f({theme:e,variable:`foreground.subtle`})}">
      <path fill="currentColor" d="M12.688 5.61a.5.5 0 01.69.718l-.066.062-5 4a.5.5 0 01-.542.054l-.082-.054-5-4a.5.5 0 01.55-.83l.074.05L8 9.359l4.688-3.75z"/>
    </svg>`,y=`url("data:image/svg+xml,${encodeURIComponent(v)}")`;return a`
    border-color: ${n?l:c};
    background-color: ${s};
    color: ${o};

    &::placeholder {
      opacity: 1;
      color: ${g};
    }

    &::-webkit-datetime-edit {
      color: ${g};
    }

    &::-webkit-calendar-picker-indicator {
      background-image: ${y};
    }

    &[readonly],
    &[aria-readonly='true'] {
      background-color: ${_};
    }

    &:hover {
      border-color: ${l};
    }

    ${w({theme:e,inset:r,color:{variable:u},styles:{borderColor:d},condition:!t})}

    &::-webkit-calendar-picker-indicator:focus-visible {
      ${w({theme:e})}
    }

    &:disabled,
    &[aria-disabled='true'] {
      border-color: ${m};
      background-color: ${p};
      color: ${h};
    }
  `}};

  &:disabled {
    cursor: default;
  }

  ${b};
`,Qe=o.div.attrs({"data-garden-id":`forms.field`})`
  position: relative; /* [1] */
  direction: ${e=>e.theme.rtl?`rtl`:`ltr`};
  margin: 0; /* [2] */
  border: 0; /* [2] */
  padding: 0; /* [2] */
  font-size: 0; /* [3] */

  ${b};
`,$e=(0,O.createContext)(void 0),et=()=>(0,O.useContext)($e),tt=O.forwardRef(({onSelect:e,isBare:t,isCompact:n,focusInset:r,validation:i,...a},o)=>{let c=L(),l=et(),u=a;c&&(u=c.getInputProps(u));let d=a.readOnly?s(e,e=>{e.currentTarget.select()}):e;return O.createElement(Ze,{ref:o,onSelect:d,...u,$isBare:t,$isCompact:l?l.isCompact:n,$focusInset:l&&r===void 0?!0:r,$validation:i})});tt.displayName=`Input`;function nt(e){return t=>{for(let n of e)it(n,t)}}function rt(e){return t=>{let n=[];for(let r of e){let e=it(r,t),i=typeof e==`function`;n.push(i?e:()=>it(r,null))}return()=>{for(let e of n)e()}}}function it(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}var at=parseInt(O.version.split(`.`)[0],10)>=19?rt:nt,ot=`forms.toggle_label`,st=e=>{let t=e.theme.space.base*10,n=t+e.theme.space.base*2;return a`
    padding-${e.theme.rtl?`right`:`left`}: ${n}px;

    &[hidden] {
      padding-${e.theme.rtl?`right`:`left`}: ${t}px;
    }
  `},ct=o(H).attrs({"data-garden-id":ot})`
  ${e=>st(e)};

  ${b};
`,lt=o(U).attrs({"data-garden-id":`forms.radio_hint`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>i(`${e.theme.space.base} * 6px`)};

  ${b};
`,ut=o(lt).attrs({"data-garden-id":`forms.checkbox_hint`})`
  ${b};
`,dt=o(U).attrs({"data-garden-id":`forms.toggle_hint`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>i(`${e.theme.space.base} * 12px`)};

  ${b};
`,ft=O.forwardRef((e,t)=>{let{hasHint:n,setHasHint:r,getHintProps:i}=L()||{},a=R();(0,O.useEffect)(()=>(!n&&r&&r(!0),()=>{n&&r&&r(!1)}),[n,r]);let o;o=a===`checkbox`?ut:a===`radio`?lt:a===`toggle`?dt:U;let s=e;return i&&(s=i(s)),O.createElement(o,{ref:t,...s})});ft.displayName=`Field.Hint`;var pt=o(V).attrs({"data-garden-id":`forms.radio_message`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>i(`${e.theme.space.base} * 6px`)};

  ${b};
`,mt=o(pt).attrs({"data-garden-id":`forms.checkbox_message`})`
  ${b};
`,ht=o(V).attrs({"data-garden-id":`forms.toggle_message`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>i(`${e.theme.space.base} * 12px`)};

  & ${He} {
    ${e=>e.theme.rtl?`right`:`left`}: ${e=>i(`${e.theme.space.base} * 10px - ${e.theme.iconSizes.md}`)};
  }

  ${b};
`,gt={error:(0,O.forwardRef)((e,t)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,I.jsx)(`path`,{fill:`currentColor`,d:`M10 12.166a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6.333c.46 0 .833.374.833.834v3.75a.833.833 0 0 1-1.666 0v-3.75c0-.46.373-.834.833-.834`}),(0,I.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.667A8.333 8.333 0 1 1 1.667 10 8.333 8.333 0 0 1 10 1.667m0 1.666a6.667 6.667 0 1 0 0 13.334 6.667 6.667 0 0 0 0-13.334`})]})),warning:(0,O.forwardRef)((e,t)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,I.jsx)(`path`,{fill:`currentColor`,d:`M10 12.292a1.041 1.041 0 1 1 0 2.082 1.041 1.041 0 0 1 0-2.082m0-4.775c.46 0 .833.372.833.833v2.495a.833.833 0 0 1-1.667 0V8.35c0-.46.374-.833.834-.833`}),(0,I.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M7.844 3.738c.963-1.65 3.348-1.65 4.312 0l5.835 10.007c.97 1.664-.23 3.755-2.156 3.755H4.165c-1.926 0-3.126-2.09-2.156-3.755zm2.872.84a.83.83 0 0 0-1.433 0L3.45 14.585a.83.83 0 0 0 .716 1.248h11.67c.6 0 .988-.61.768-1.143l-.052-.105z`})]})),success:(0,O.forwardRef)((e,t)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,I.jsx)(`path`,{fill:`currentColor`,d:`M11.81 7.034a.833.833 0 1 1 1.381.932l-3.646 5.416a.833.833 0 0 1-1.28.124l-2.188-2.188a.834.834 0 0 1 1.179-1.178l1.472 1.471z`}),(0,I.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.666a8.334 8.334 0 1 1-.001 16.667A8.334 8.334 0 0 1 10 1.666m0 1.667a6.667 6.667 0 1 0 0 13.335 6.667 6.667 0 0 0 0-13.335`})]}))},_t=({validation:e,children:t,...n})=>{let r=e?gt[e]:void 0;return O.createElement(He,{"aria-hidden":!1,role:`img`,...n},r?O.createElement(r,null):t)};_t.displayName=`Field.MessageIcon`;var vt=O.forwardRef(({validation:e,validationLabel:t,children:n,...r},i)=>{let{hasMessage:a,setHasMessage:o,getMessageProps:s}=L()||{},c=R();(0,O.useEffect)(()=>(!a&&o&&o(!0),()=>{a&&o&&o(!1)}),[a,o]);let l;l=c===`checkbox`?mt:c===`radio`?pt:c===`toggle`?ht:V;let u={$validation:e,$validationLabel:t,...r};s&&(u=s(u));let d=te(vt,u,`$validationLabel`,e,e!==void 0);return O.createElement(l,{ref:i,...u},!!e&&O.createElement(_t,{validation:e,"aria-label":d}),n)});vt.displayName=`Field.Message`;var yt=o((0,O.forwardRef)((e,t)=>(0,I.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`,ref:t,...e,children:(0,I.jsx)(`circle`,{cx:6,cy:6,r:2,fill:`currentColor`})}))).attrs({"data-garden-id":`forms.radio_svg`})`
  transition: opacity 0.25s ease-in-out;
  opacity: 0;

  ${We}:checked ~ ${B} > & {
    opacity: 1;
  }

  ${b};
`,bt=o((0,O.forwardRef)((e,t)=>(0,I.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`,ref:t,...e,children:(0,I.jsx)(`circle`,{cx:8,cy:8,r:6,fill:`currentColor`})}))).attrs({"data-garden-id":`forms.toggle_svg`})`
  transition: all 0.15s ease-in-out;

  ${b};
`,xt=o(Me)`
  width: ${e=>F(e.theme,!0)};
  height: ${e=>F(e.theme,!0)};
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${Ge}:checked ~ ${H} > & {
    opacity: 1;
  }

  ${Ge}:indeterminate ~ ${H} > & {
    opacity: 0;
  }

  ${b};
`,St=o((0,O.forwardRef)((e,t)=>(0,I.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,I.jsx)(`path`,{fill:`currentColor`,d:`M14.032 2.5c.44 0 .818 0 1.13.025.33.027.657.087.973.247a2.5 2.5 0 0 1 1.092 1.093c.161.316.22.643.248.973.025.312.025.69.025 1.13v8.064c0 .44 0 .818-.025 1.13-.027.33-.087.657-.248.973a2.5 2.5 0 0 1-1.092 1.092c-.316.161-.644.22-.973.248-.312.025-.69.025-1.13.025H5.968c-.44 0-.818 0-1.13-.025-.33-.027-.657-.087-.973-.248a2.5 2.5 0 0 1-1.093-1.092c-.16-.316-.22-.644-.247-.973-.025-.312-.025-.69-.025-1.13V5.968c0-.44 0-.818.025-1.13.027-.33.087-.657.247-.973a2.5 2.5 0 0 1 1.093-1.093c.316-.16.643-.22.973-.247.312-.025.69-.025 1.13-.025z`})})))`
  width: ${e=>F(e.theme,!0)};
  height: ${e=>F(e.theme,!0)};
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${Ge}:indeterminate ~ ${H} > & {
    opacity: 1;
  }

  ${b};
`,Ct=O.forwardRef(({children:e,isRegular:t,...n},r)=>{let i=L(),a=qe(),o=R(),c=a&&t===void 0?!0:t,l=n;if(i&&(l=i.getLabelProps(l),o===void 0)){let{setIsLabelActive:e,setIsLabelHovered:t}=i;l.onMouseUp=s(n.onMouseUp,()=>{e(!1)}),l.onMouseDown=s(n.onMouseDown,()=>{e(!0)}),l.onMouseEnter=s(n.onMouseEnter,()=>{t(!0)}),l.onMouseLeave=s(n.onMouseLeave,()=>{t(!1)})}return o===`radio`?O.createElement(B,{ref:r,...l,$isRegular:c},O.createElement(yt,null),e):o===`checkbox`?(l.onClick=s(l.onClick,e=>{let t=navigator?.userAgent.toLowerCase().indexOf(`firefox`)>-1;if(i&&t&&e.target instanceof Element){let t=e.target.getAttribute(`for`);if(!t)return;let n=document.getElementById(t);n&&n.type===`checkbox`&&(e.shiftKey&&(n.click(),n.checked=!0),n.focus())}}),O.createElement(H,{ref:r,...l,$isRegular:c},O.createElement(xt,null),O.createElement(St,null),e)):o===`toggle`?O.createElement(ct,{ref:r,...l,$isRegular:c},O.createElement(bt,null),e):O.createElement(z,{ref:r,...l,$isRegular:c},e)});Ct.displayName=`Field.Label`;var wt=O.forwardRef((e,t)=>{let[n,r]=(0,O.useState)(!1),[i,a]=(0,O.useState)(!1),[o,s]=(0,O.useState)(!1),[l,u]=(0,O.useState)(!1),{getInputProps:d,getMessageProps:f,...p}=c({idPrefix:e.id,hasHint:n,hasMessage:i}),m=(0,O.useMemo)(()=>({...p,getInputProps:d,getMessageProps:f,isLabelActive:o,setIsLabelActive:s,isLabelHovered:l,setIsLabelHovered:u,hasHint:n,setHasHint:r,hasMessage:i,setHasMessage:a}),[p,d,f,o,l,n,i]);return O.createElement(Le.Provider,{value:m},O.createElement(Qe,{...e,ref:t}))});wt.displayName=`Field`;var W=wt;W.Hint=ft,W.Label=Ct,W.Message=vt;var Tt=(0,O.forwardRef)((e,t)=>(0,I.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,I.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),Et=E,Dt=we,Ot=P,kt=(0,O.createContext)(void 0),G=()=>{let e=(0,O.useContext)(kt);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},At=`modals.backdrop`,jt=d`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,Mt=o.div.attrs({"data-garden-id":At})`
  display: flex;
  position: fixed;
  inset: 0;
  align-items: ${e=>e.$isCentered&&`center`};
  justify-content: ${e=>e.$isCentered&&`center`};
  z-index: 400;
  background-color: ${({theme:e})=>f({theme:e,hue:`neutralHue`,transparency:e.opacity[1e3],light:{shade:900},dark:{shade:1200}})};
  overflow: auto;
  -webkit-overflow-scrolling: touch; /* [1] */
  font-family: ${e=>e.theme.fonts.system};
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?a`
      animation: ${jt} 0.15s ease-in;
    `:``};

  ${b};
`;Mt.propTypes={$isCentered:k.default.bool,$isAnimated:k.default.bool};var Nt=`modals.close`,K={top:2.5,side:6.5,size:10},Pt=o(M).attrs({"data-garden-id":Nt})`
  position: absolute;
  top: ${e=>e.theme.space.base*K.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*K.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>F(e.theme)};
    height: ${e=>F(e.theme)};
  }

  ${b};
`,Ft=o.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(K.size+K.side+2)}px;`} /* [1] */
  line-height: ${e=>v(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>a`
    border-bottom-color: ${f({theme:t,variable:`border.subtle`})};
    color: ${f({theme:t,variable:e?`foreground.danger`:`foreground.default`})};
  `};

  ${b};
`,It=o.div.attrs({"data-garden-id":`modals.body`})`
  display: block;
  margin: 0;
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  height: 100%;
  overflow: auto;
  line-height: ${e=>v(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  color-scheme: only ${e=>e.theme.colors.base};
  color: ${({theme:e})=>f({theme:e,variable:`foreground.default`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${b};
`,Lt=o.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${b};
`,Rt=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),zt=typeof Element>`u`,q=zt?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,J=!zt&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},Y=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):Y(e.parentNode))},Bt=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},Vt=function(e,t,n){if(Y(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(Rt));return t&&q.call(e,Rt)&&r.unshift(e),r=r.filter(n),r},Ht=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!Y(a,!1))if(a.tagName===`SLOT`){var o=a.assignedElements(),s=Ht(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{q.call(a,Rt)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!Y(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=Ht(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}return r},Ut=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},Wt=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||Bt(e))&&!Ut(e)?0:e.tabIndex},Gt=function(e,t){var n=Wt(e);return n<0&&t&&!Ut(e)?0:n},Kt=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},qt=function(e){return e.tagName===`INPUT`},Jt=function(e){return qt(e)&&e.type===`hidden`},Yt=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},Xt=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},Zt=function(e){if(!e.name)return!0;var t=e.form||J(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=Xt(r,e.form);return!i||i===e},Qt=function(e){return qt(e)&&e.type===`radio`},$t=function(e){return Qt(e)&&!Zt(e)},en=function(e){var t=e&&J(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=J(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},tn=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},nn=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=q.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(q.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=J(e);if(s&&!s.shadowRoot&&r(s)===!0)return tn(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(en(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return tn(e);return!1},rn=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return q.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},an=function(e,t){return!(t.disabled||Jt(t)||nn(t,e)||Yt(t)||rn(t))},on=function(e,t){return!($t(t)||Wt(t)<0||!an(e,t))},sn=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},cn=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=Gt(a,i),s=i?cn(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(Kt).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},ln=function(e,t){return t||={},cn(t.getShadowRoot?Ht([e],t.includeContainer,{filter:on.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:sn}):Vt(e,t.includeContainer,on.bind(null,t)))};function un(e){return e&&e.ownerDocument||document}function dn(e){e===void 0&&(e=un());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var fn=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,O.createRef)()})=>{let a=(0,O.useRef)(null),[o,c]=(0,O.useState)(i.current);(0,O.useEffect)(()=>{i.current!==o&&c(i.current)});let l=(0,O.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),u=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},d=()=>{let e=dn(n||document),t=o;return t.contains(e)?e:t},f=()=>{let e=ln(o);return{firstItem:e[0]||d(),lastItem:e[e.length-1]||d()}};return(0,O.useEffect)(()=>{let r=n||document;return a.current=dn(r),e&&l(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&l(a.current)}},[e,t,n,l,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:s(e,e=>{if(e.key!==S.TAB)return;u();let t=f();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(l(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(l(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:l}},pn=({children:e,render:t=e,...n})=>O.createElement(O.Fragment,null,t(fn(n)));pn.propTypes={children:k.default.func,render:k.default.func,focusOnMount:k.default.bool,restoreFocus:k.default.bool,environment:k.default.any,containerRef:k.default.any.isRequired,focusElem:k.default.func},pn.defaultProps={focusOnMount:!0,restoreFocus:!0};var mn=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let c=h(r),l=`${c}__title`,u=`${c}__content`,d=(0,O.useRef)(!1),f=(0,O.useRef)(!1),p=e=>{a?.(e)},m=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:s(e,()=>{d.current=!0}),onMouseUp:s(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!f.current&&n&&p(e),f.current=!1,setTimeout(()=>{d.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},g=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...c}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":l,"aria-describedby":u,onBlur:s(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;d.current||i.current?.contains(t)||p(e)})}:void 0),onMouseDown:s(o,()=>{f.current=!0}),onKeyDown:s(a,e=>{e.key===S.ESCAPE&&p(e)}),...c}),_=({id:e=l,...t}={})=>({id:e,...t}),v=({id:e=u,...t}={})=>({id:e,...t}),y=({onClick:e,...t})=>({onClick:s(e,e=>{p(e)}),...t}),{getContainerProps:b}=fn({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:m,getModalProps:e=>b(g(e)),getTitleProps:_,getContentProps:v,getCloseProps:y,closeModal:p}},hn=({children:e,render:t=e,...n})=>O.createElement(O.Fragment,null,t(mn(n)));hn.propTypes={children:k.default.func,render:k.default.func,onClose:k.default.func,modalRef:k.default.any.isRequired,idPrefix:k.default.string,focusOnMount:k.default.bool,restoreFocus:k.default.bool,environment:k.default.any},hn.defaultProps={focusOnMount:!0,restoreFocus:!0};var gn=`modals.modal`,_n=d`
  0% {
    transform: scale(0);
    opacity: 0;
  }

  50% {
    transform: scale(1.05);
  }

  100% {
    opacity: 1;
  }
`,vn=o.div.attrs({"data-garden-id":gn})`
  display: flex;
  position: fixed;
  flex-direction: column;
  animation-delay: 0.01s;
  margin: ${e=>e.$isCentered?`0`:`${e.theme.space.base*12}px`};
  border: ${e=>e.theme.borders.sm};
  border-radius: ${e=>e.theme.borderRadii.md};
  min-height: 60px;
  max-height: calc(100vh - ${e=>e.theme.space.base*24}px);
  overflow: auto;
  direction: ${e=>e.theme.rtl&&`rtl`};

  ${e=>e.$isAnimated?a`
      animation: ${_n} 0.3s ease-in;
    `:``};

  ${e=>a`
    ${ne(`up`,e.$isLarge?`md`:`sm`,e.theme)} {
      width: ${e.$isLarge?e.theme.breakpoints.md:e.theme.breakpoints.sm};
    }
  `};

  ${({theme:e})=>{let t=`${e.space.base*5}px`,n=`${e.space.base*7}px`,r=f({variable:`shadow.large`,theme:e}),i=e.shadows.lg(t,n,r);return a`
    border-color: ${f({theme:e,variable:`border.default`})};
    box-shadow: ${i};
    background-color: ${f({theme:e,variable:`background.raised`})};
  `}};

  &:focus {
    outline: none;
  }

  /* stylelint-disable-next-line */
  @media (max-height: 399px) {
    top: ${e=>e.theme.space.base*6}px;
    bottom: auto;
    margin-bottom: ${e=>e.theme.space.base*6}px;
    max-height: calc(100vh - ${e=>e.theme.space.base*12}px);
  }

  @media screen and (-ms-high-contrast: active), screen and (-ms-high-contrast: none) {
    right: ${e=>e.$isCentered&&`50%`}; /* [1] */
    bottom: ${e=>e.$isCentered&&`50%`}; /* [1] */
    transform: ${e=>e.$isCentered&&`translate(50%, 50%)`}; /* [1] */
  }

  ${b};
`;vn.propTypes={$isLarge:k.default.bool,$isAnimated:k.default.bool};var yn=(0,O.forwardRef)((e,t)=>{let{getContentProps:n}=G();return O.createElement(It,{...n(e),ref:t})});yn.displayName=`Modal.Body`;var bn=(0,O.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=G();(0,O.useEffect)(()=>(r(!0),()=>r(!1)));let i=te(bn,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return O.createElement(Pt,{...n({...e,"aria-label":i}),ref:t},O.createElement(Tt,null))});bn.displayName=`Modal.Close`;var xn=o.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${f({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${b};
`,Sn=O.forwardRef((e,t)=>{let{isLarge:n}=G();return O.createElement(xn,{ref:t,$isLarge:n,...e})});Sn.displayName=`Modal.Footer`;var Cn=O.forwardRef((e,t)=>O.createElement(Lt,{ref:t,...e}));Cn.displayName=`Modal.FooterItem`;var wn=o((0,O.forwardRef)((e,t)=>(0,I.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,I.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.666a8.334 8.334 0 1 1-.001 16.667A8.334 8.334 0 0 1 10 1.666m0 10.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m0-6.333a.834.834 0 0 0-.833.834V10a.833.833 0 1 0 1.666 0V6.667A.834.834 0 0 0 10 5.833`})})))`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>F(e.theme)};
  height: ${e=>F(e.theme)};
`,Tn=(0,O.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=G();return(0,O.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),O.createElement(Ft,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&O.createElement(wn,null),e)});Tn.displayName=`Modal.Header`,Tn.propTypes={isDanger:k.default.bool,tag:k.default.any};function En(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function Dn(e){return`window`in e&&e.window===e?e:En(e)&&e.defaultView||!1}function On(e){var t=Ie(e);return t&&t.defaultView||window}function kn(e,t){return On(e).getComputedStyle(e,t)}var An=/([A-Z])/g;function jn(e){return e.replace(An,`-$1`).toLowerCase()}var Mn=/^ms-/;function X(e){return jn(e).replace(Mn,`-ms-`)}var Nn=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function Pn(e){return!!(e&&Nn.test(e))}function Fn(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(X(t))||kn(e).getPropertyValue(X(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(X(i)):Pn(i)?r+=i+`(`+a+`) `:n+=X(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var In=!!(typeof window<`u`&&window.document&&window.document.createElement),Z;function Ln(e){if((!Z&&Z!==0||e)&&In){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Z=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Z}var Rn=e=>{let t=Ie(e),n=On(t),r=e&&e.tagName.toLowerCase()===`body`;if(!Dn(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Q=(0,O.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:a=!0,id:o,appendToNode:s,focusOnMount:c,restoreFocus:u,...d},f)=>{let p=(0,O.useContext)(l),m=(0,O.useRef)(null),h=re(p),[g,_]=(0,O.useState)(!1),[v,y]=(0,O.useState)(!1),{getBackdropProps:b,getModalProps:x,getTitleProps:S,getContentProps:C,getCloseProps:w}=mn({idPrefix:o,onClose:n,modalRef:m,focusOnMount:c,restoreFocus:u,environment:h});(0,O.useEffect)(()=>{if(!h)return;let e=h.querySelector(`html`),t=h.querySelector(`body`),n,r;if(t){if(Rn(t)){let e=Ln(),n=parseInt(Fn(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[h]);let T=(0,O.useMemo)(()=>{if(s)return s;if(h)return h.body},[s,h]),ee=(0,O.useMemo)(()=>({isLarge:r,isCloseButtonPresent:g,hasHeader:v,setHasHeader:y,getTitleProps:S,getContentProps:C,getCloseProps:w,setIsCloseButtonPresent:_}),[r,v,g,S,C,w]),E=x({"aria-describedby":void 0,...v?{}:{"aria-labelledby":void 0}}),D=v?`aria-labelledby`:`aria-label`,ne=v?E[`aria-labelledby`]:`Modal dialog`,k=v?E[`aria-labelledby`]:d[`aria-label`],A={[D]:te(Q,{[D]:k},D,ne,m.current!==null)};return T?(0,Fe.createPortal)(O.createElement(kt.Provider,{value:ee},O.createElement(Mt,{$isCentered:i,$isAnimated:a,...b(e)},O.createElement(vn,{$isCentered:i,$isAnimated:a,$isLarge:r,...E,...A,...d,ref:at([f,m])},t))),T):null});Q.displayName=`Modal`,Q.propTypes={backdropProps:k.default.object,isLarge:k.default.bool,isAnimated:k.default.bool,isCentered:k.default.bool,focusOnMount:k.default.bool,restoreFocus:k.default.bool,onClose:k.default.func,appendToNode:k.default.any};var $=Q;$.Body=yn,$.Close=bn,$.Footer=Sn,$.FooterItem=Cn,$.Header=Tn;var zn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M9.442 6.904v9.294H1.75l7.692-9.294Zm0-3.334a3.857 3.857 0 0 1-3.846 3.846A3.857 3.857 0 0 1 1.75 3.57h7.692Zm1.282 12.63a3.857 3.857 0 0 1 3.846-3.847 3.857 3.857 0 0 1 3.847 3.846h-7.693Zm0-3.334V3.57h7.693l-7.693 9.295Z`})]})),Bn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M4.629 1.279A.398.398 0 0 0 4.247 1a.405.405 0 0 0-.382.279L3.537 2.3c-.158.46-.53.83-.988.984l-1.026.344a.4.4 0 0 0-.273.382c0 .17.115.323.278.377.106.039.236.078.379.12.449.134 1.013.303 1.253.585.282.237.444.785.577 1.23.045.152.086.292.128.404.103.366.66.366.764 0l.322-1.027c.153-.454.524-.825.982-.978l1.043-.334c.365-.103.365-.66 0-.764L5.95 3.3c-.768-.221-1.007-1.004-1.22-1.699-.034-.11-.067-.219-.101-.322ZM8.75 2.818c0-.452.366-.818.818-.818h.864c.452 0 .818.366.818.818V4h4.614c.903 0 1.636.733 1.636 1.637V7a1.5 1.5 0 0 1 0 3v6.364c0 .903-.733 1.636-1.636 1.636H4.136A1.636 1.636 0 0 1 2.5 16.364V10a1.5 1.5 0 0 1-.124-2.995c.02.065.043.132.066.197.293.914 1.135 1.298 1.805 1.298.68 0 1.536-.396 1.817-1.34l.309-.984.001-.002a.086.086 0 0 1 .033-.03l1.01-.323c.94-.283 1.333-1.14 1.333-1.816V2.818Zm-2 8.682a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Zm7.75-1.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0Zm-2 3.25h-5V15h5v-1.5Z`})]})),Vn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M12.5833 13.6667C13.0436 13.6667 13.4167 14.0398 13.4167 14.5 13.4167 14.9602 13.0436 15.3333 12.5833 15.3333H7.16667C6.70643 15.3333 6.33333 14.9602 6.33333 14.5 6.33333 14.0398 6.70643 13.6667 7.16667 13.6667H12.5833ZM9.66667 10.3333C10.1269 10.3333 10.5 10.7064 10.5 11.1667 10.5 11.6269 10.1269 12 9.66667 12H7.16667C6.70643 12 6.33333 11.6269 6.33333 11.1667 6.33333 10.7064 6.70643 10.3333 7.16667 10.3333H9.66667Z`}),(0,I.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M9.8099 2C10.4728 2.00006 11.1087 2.26365 11.5775 2.73242L15.6009 6.75586C16.0697 7.22466 16.3333 7.86049 16.3333 8.52344V16.1667C16.3333 17.5474 15.2141 18.6667 13.8333 18.6667H5.5C4.1193 18.6667 3 17.5474 3 16.1667V4.5C3 3.11929 4.11929 2 5.5 2H9.8099ZM5.5 3.66667C5.03976 3.66667 4.66667 4.03976 4.66667 4.5V16.1667C4.66667 16.6269 5.03975 17 5.5 17H13.8333C14.2936 17 14.6667 16.6269 14.6667 16.1667V8.66667H12.1667C10.7859 8.66667 9.66667 7.54737 9.66667 6.16667V3.66667H5.5ZM11.3333 6.16667C11.3333 6.62691 11.7064 7 12.1667 7H13.4883L11.3333 4.84505V6.16667Z`})]})),Hn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M5 2.5h10A2.5 2.5 0 0 1 17.5 5v5h-4.272a.833.833 0 0 0-.807.626 2.501 2.501 0 0 1-4.842 0A.833.833 0 0 0 6.772 10H2.5V5A2.5 2.5 0 0 1 5 2.5Z M17.5 11.667V15a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 15v-5 1.667h3.68a4.167 4.167 0 0 0 7.64 0h3.68Z`})]})),Un=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M8.154 2.654a2.218 2.218 0 0 1 3.692 0l.463.696c.188.281.53.417.86.34l.571-.131a2.252 2.252 0 0 1 2.701 2.7l-.132.573c-.076.33.06.671.341.859l.696.463a2.218 2.218 0 0 1 0 3.692l-.696.463a.813.813 0 0 0-.34.86l.131.571a2.252 2.252 0 0 1-2.7 2.701l-.573-.132a.813.813 0 0 0-.859.341l-.463.696a2.218 2.218 0 0 1-3.692 0l-.463-.696a.813.813 0 0 0-.86-.34l-.571.131a2.252 2.252 0 0 1-2.701-2.7l.132-.573a.813.813 0 0 0-.341-.859l-.696-.463a2.218 2.218 0 0 1 0-3.692l.696-.463a.813.813 0 0 0 .34-.86l-.13-.571a2.252 2.252 0 0 1 2.7-2.701l.573.132c.33.076.671-.06.859-.341l.463-.696ZM7.084 10a2.917 2.917 0 1 0 5.833 0 2.917 2.917 0 0 0-5.834 0Z`})]})),Wn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M15.739 1.954a.324.324 0 0 0-.644 0c-.088.762-.315 1.284-.669 1.639-.354.354-.877.58-1.64.668a.324.324 0 0 0 .002.644c.748.085 1.283.311 1.647.668.361.355.592.877.659 1.632a.324.324 0 0 0 .646-.001c.064-.742.294-1.275.658-1.64.364-.363.898-.594 1.64-.658a.324.324 0 0 0 0-.645c-.754-.067-1.276-.298-1.631-.66-.357-.363-.584-.898-.668-1.647ZM9.995 4.073a.833.833 0 0 0-1.656-.002c-.226 1.96-.808 3.303-1.72 4.215-.911.912-2.255 1.494-4.215 1.72a.833.833 0 0 0 .002 1.655c1.926.219 3.3.8 4.236 1.718.93.913 1.522 2.255 1.695 4.195a.833.833 0 0 0 1.66-.002c.165-1.907.757-3.28 1.693-4.215.936-.936 2.308-1.528 4.215-1.693a.833.833 0 0 0 .002-1.66c-1.94-.173-3.282-.766-4.194-1.696-.918-.934-1.5-2.309-1.718-4.235Z`})]})),Gn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10.0001 1.66663C14.6024 1.66663 18.3334 5.39758 18.3334 9.99996C18.3334 14.6023 14.6024 18.3333 10.0001 18.3333C5.39771 18.3333 1.66675 14.6023 1.66675 9.99996C1.66675 5.39758 5.39771 1.66663 10.0001 1.66663ZM12.9656 6.80904C12.5838 6.55213 12.0662 6.65292 11.8092 7.03447L8.72733 11.6113L7.25594 10.14C6.93051 9.81446 6.40299 9.81446 6.07756 10.14C5.75211 10.4654 5.75211 10.9929 6.07756 11.3183L8.26506 13.5058C8.44116 13.6819 8.687 13.7699 8.93483 13.7459C9.18241 13.7218 9.40616 13.5885 9.54516 13.3821L13.191 7.96545C13.4479 7.58375 13.3472 7.0661 12.9656 6.80904Z`})]})),Kn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,I.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,I.jsx)(`title`,{id:t,children:e}):null,(0,I.jsx)(`path`,{fill:`currentColor`,d:`M11.91 2.744a.834.834 0 0 1 1.18 1.178L7.6 9.41a.834.834 0 0 0 0 1.18l5.488 5.488.058.063a.834.834 0 0 1-1.173 1.172l-.063-.057-5.489-5.488a2.5 2.5 0 0 1 0-3.535v-.001l5.489-5.488Z`})]})),qn=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='96'%20height='96'%20viewBox='0%200%2096%2096'%20fill='none'%20role='img'%20aria-label='Swift%20Finance'%3e%3cdefs%3e%3clinearGradient%20id='sf-bg'%20x1='12'%20y1='8'%20x2='84'%20y2='88'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%235B4FCF'/%3e%3cstop%20offset='1'%20stop-color='%234338CA'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='96'%20height='96'%20rx='22'%20fill='url(%23sf-bg)'/%3e%3cpath%20d='M58%2028H38c-6.6%200-12%204.5-12%2010.5%200%205.2%203.6%209.2%209%2010.8l14%204.2c2.4.7%204%202.4%204%204.5%200%202.8-2.4%205-5.5%205H34v8h25.5c7.2%200%2013-5.2%2013-11.5%200-5.8-4-10.2-10-12l-14-4.2c-2.2-.6-3.5-2.2-3.5-4.2%200-2.5%202.1-4.6%204.8-4.6H58V28z'%20fill='%23fff'%20/%3e%3c/svg%3e`,Jn=``+new URL(`joes-coffee-cover-5xy3CllZ.png`,import.meta.url).href,Yn=``+new URL(`joes-coffee-logo-PtJ0f7eV.png`,import.meta.url).href;export{F as C,Ne as S,tt as _,Gn as a,z as b,Hn as c,zn as d,$ as f,W as g,Et as h,Kn as i,Vn as l,Dt as m,Jn as n,Wn as o,Ot as p,qn as r,Un as s,Yn as t,Bn as u,U as v,Pe as x,V as y};