import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{At as t,Bt as n,Ct as r,Et as i,Ft as a,It as o,J as s,K as c,Lt as l,Mt as u,Nt as d,St as f,Tt as p,Vt as m,X as h,_t as g,at as _,bt as v,gt as y,kt as b,ot as x,q as S,st as C,vt as w,wt as T,xt as ee,yt as te}from"./LaunchpadMainContent-B5wAvUhx.js";import{t as E}from"./Progress-iBFzZbYk.js";var D=(e,t)=>{let n=Object.keys(e),r=n.indexOf(t)+1;if(n[r]){let t=T(e[n[r]]);return`${t[0]-.02}${t[1]}`}};function ne(e,n,r){let i,a,o,s=r&&r.breakpoints?r.breakpoints:t.breakpoints;if(typeof n==`string`?e===`up`?a=s[n]:e===`down`?n===`xl`?a=t.breakpoints.xs:o=D(s,n):e===`only`&&(a=s[n],o=D(s,n)):e===`between`&&(a=s[n[0]],o=D(s,n[1])),a)i=`@media (min-width: ${a})`,o&&(i=`${i} and (max-width: ${o})`);else if(o)i=`@media (max-width: ${o})`;else throw Error(`Unexpected query and breakpoint combination: '${e}', '${n}'.`);return i}var O=e(m()),re=e=>{let[t,n]=(0,O.useState)();return(0,O.useEffect)(()=>{e&&e.document?n(e.document):n(document)},[e]),t},k=e(u()),A=[`small`,`medium`,`large`],ie=`buttons.icon_button`,ae=({theme:e})=>{let t={theme:e,variable:`foreground.subtle`};return a([`color:`,`;&:hover{color:`,`;}&:active,&[aria-pressed='true'],&[aria-pressed='mixed']{color:`,`;}`],f(t),f({...t,dark:{offset:-100},light:{offset:100}}),f({...t,dark:{offset:-200},light:{offset:200}}))},j=o(_).attrs(e=>{let t=e[`data-garden-id`];return{"data-garden-id":t&&t!==`buttons.button`?t:ie,"data-garden-version":`9.16.1`}}).withConfig({displayName:`StyledIconButton`,componentId:`sc-1t0ughp-0`})([``,`;& `,`{`,`}`,`;`],e=>{let t=x(e);return a([`border:`,`;padding:0;width:`,`;min-width:`,`;`,`;&:disabled{background-color:`,`;}`],e.$isBasic&&`none`,t,t,e.$isBasic&&!(e.$isPrimary||e.$isDanger||e.disabled)&&ae(e),!e.$isPrimary&&`transparent`)},C,e=>{let t=e.theme.iconSizes.md;return a([`width:`,`;height:`,`;& > svg{transition:opacity 0.15s ease-in-out;}`],t,t)},b),M=(0,O.createContext)(void 0),oe=()=>(0,O.useContext)(M),N=({isRotated:e,...t})=>O.createElement(C,Object.assign({$position:`start`,$isRotated:e},t));N.displayName=`Button.StartIcon`;var se=N,ce=({isRotated:e,...t})=>O.createElement(C,Object.assign({$position:`end`,$isRotated:e},t));ce.displayName=`Button.EndIcon`;var le=ce,ue=(0,O.forwardRef)(({focusInset:e,isBasic:t,isDanger:n,isLink:r,isNeutral:i,isPill:a,isPrimary:o,isStretched:s,size:c=`medium`,type:l=`button`,...u},d)=>{let f=oe();return O.createElement(_,Object.assign({},u,{type:l,$focusInset:e||f,$isBasic:t,$isDanger:n,$isLink:r,$isNeutral:i,$isPill:a,$isPrimary:o,$isStretched:s,$isUnderlined:r,$size:c,ref:d}))});ue.displayName=`Button`,ue.propTypes={focusInset:k.default.bool,isBasic:k.default.bool,isDanger:k.default.bool,isLink:k.default.bool,isNeutral:k.default.bool,isPill:k.default.bool,isPrimary:k.default.bool,isStretched:k.default.bool,size:k.default.oneOf(A)};var de=ue;de.EndIcon=le,de.StartIcon=se;var P=(0,O.forwardRef)(({children:e,focusInset:t,isBasic:n=!0,isDanger:r,isNeutral:i,isPill:a=!0,isPrimary:o,isRotated:s,size:c=`medium`,type:l=`button`,...u},d)=>{let f=oe();return O.createElement(j,Object.assign({},u,{type:l,$isBasic:n,$isDanger:r,$isNeutral:i,$isPill:a,$isPrimary:o,$size:c,$focusInset:t||f,ref:d}),O.createElement(C,{$isRotated:s},e))});P.displayName=`IconButton`,P.propTypes={focusInset:k.default.bool,isBasic:k.default.bool,isDanger:k.default.bool,isNeutral:k.default.bool,isPill:k.default.bool,isPrimary:k.default.bool,isRotated:k.default.bool,size:k.default.oneOf(A)},d([`0%{transform:translate(0,5px);}3%{transform:translate(1px,-5px);}6%{transform:translate(3px,-15px);}8%{transform:translate(5px,-18px);}9%{transform:translate(7px,-21px);}11%{transform:translate(8px,-22px);}13%{transform:translate(9px,-23px);}16%{transform:translate(12px,-25px);}18%{transform:translate(13px,-26px);}23%{transform:translate(18px,-26px);}24%{transform:translate(19px,-25px);}28%{transform:translate(22px,-23px);}31%{transform:translate(24px,-21px);}33%{transform:translate(26px,-18px);}34%{transform:translate(28px,-14px);}36%{transform:translate(29px,-12px);}38%{transform:translate(30px,-5px);}39%{transform:translate(31px,5px);}54%{transform:translate(31px,3px);}59%{transform:translate(33px);}61%{transform:translate(43px);}63%{transform:translate(48px);}64%{transform:translate(51px);}66%{transform:translate(53px);}68%{transform:translate(55px);}69%{transform:translate(57px);}76%{transform:translate(60px);}81%{transform:translate(61px);}83%,100%{transform:translate(62px);}`]),d([`4%{transform:translate(0);}6%{transform:translate(-1px);}8%{transform:translate(-2px);}9%{transform:translate(-5px);}11%{transform:translate(-7px);}13%{transform:translate(-12px);}14%{transform:translate(-17px);}16%{transform:translate(-19px);}18%{transform:translate(-22px);}19%{transform:translate(-25px);}21%{transform:translate(-26px);}23%{transform:translate(-27px);}24%{transform:translate(-28px);}26%{transform:translate(-29px);}29%{transform:translate(-30px);}33%,89%{transform:translate(-31px);}91%{transform:translate(-31px,1px);}94%{transform:translate(-31px,2px);}98%{transform:translate(-31px,3px);}99%{transform:translate(-31px,4px);}100%{transform:translate(-31px,5px);}`]),d([`39%{transform:translate(0);}44%{transform:translate(0,1px);}46%{transform:translate(0,2px);}48%{transform:translate(0,3px);}49%{transform:translate(0,4px);}51%{transform:translate(0,5px);}53%{transform:translate(-1px,-6px);}54%{transform:translate(-2px,-13px);}56%{transform:translate(-3px,-15px);}58%{transform:translate(-5px,-19px);}59%{transform:translate(-7px,-21px);}61%{transform:translate(-8px,-22px);}63%{transform:translate(-9px,-24px);}64%{transform:translate(-11px,-25px);}66%{transform:translate(-12px,-26px);}74%{transform:translate(-19px,-26px);}76%{transform:translate(-20px,-25px);}78%{transform:translate(-22px,-24px);}81%{transform:translate(-24px,-21px);}83%{transform:translate(-26px,-19px);}84%{transform:translate(-28px,-15px);}86%{transform:translate(-29px,-13px);}88%{transform:translate(-30px,-6px);}89%{transform:translate(-31px,5px);}91%{transform:translate(-31px,4px);}93%{transform:translate(-31px,3px);}94%{transform:translate(-31px,2px);}98%{transform:translate(-31px,1px);}100%{transform:translate(-31px);}`]);var fe=d([`0%{visibility:hidden;}1%{visibility:visible;}100%{visibility:visible;}`]),pe=o.div.attrs({"data-garden-id":`loaders.loading_placeholder`,"data-garden-version":`9.16.1`,role:`progressbar`}).withConfig({displayName:`StyledLoadingPlaceholder`,componentId:`sc-x3bwsx-0`})([`display:inline-block;`,`;`,``],({$width:e=`1em`,$height:t=`0.9em`,$fontSize:n})=>{let[r,i]=T(n),o;return o=i===void 0?n:`${r}${i===``?`px`:i}`,a([`width:`,`;height:`,`;font-size:`,`;`],e,t,o)},b),me=`loaders.skeleton`,he=d([`0%,60%{opacity:0;}100%{opacity:1;}`]),ge=d([`0%{transform:translateX(-100%);}100%{transform:translateX(100%);}`]),_e=d([`0%{transform:translateX(100%);}100%{transform:translateX(-100%)}`]),ve=({theme:e,$isLight:t})=>{let n;return n=f(t?{theme:e,hue:`white`,transparency:e.opacity[200]}:{theme:e,transparency:e.opacity[200],light:{hue:`neutralHue`,shade:700},dark:{hue:`white`}}),n},ye=o.div.attrs({"data-garden-id":me,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledSkeleton`,componentId:`sc-1raozze-0`})([`display:inline-block;position:relative;animation:`,` 750ms linear;border-radius:`,`;background-color:`,`;width:`,`;height:`,`;overflow:hidden;line-height:`,`;&::before{position:absolute;top:0;width:1000px;height:100%;content:'';`,` `,`}`,`;`],he,e=>e.theme.borderRadii.md,ve,e=>e.$width,e=>e.$height,e=>v(e.theme.fontSizes.sm,e.theme.space.base*5),({theme:e})=>e.rtl?a([`animation:`,` 1.5s ease-in-out 300ms infinite;`],_e):a([`animation:`,` 1.5s ease-in-out 300ms infinite;`],ge),e=>a([`background-image:linear-gradient( `,`,transparent,`,`,transparent );`],e.theme.rtl?`-45deg`:`45deg`,ve),b),be=o.circle.attrs(e=>({cx:40,cy:40,r:34,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:e.$strokeWidthValue,strokeDasharray:`${e.$dasharrayValue} 250`,transform:e.transform})).withConfig({displayName:`StyledSpinnerCircle`,componentId:`sc-o4kd70-0`})([``]),xe=o.svg.attrs(e=>({"data-garden-version":`9.16.1`,xmlns:`http://www.w3.org/2000/svg`,focusable:`false`,viewBox:`0 0 ${e.$width} ${e.$height}`,role:`img`})).withConfig({displayName:`StyledSVG`,componentId:`sc-1xtc3kx-0`})([``,`;`,`;`,`;`,`;`],({$containerWidth:e=`1em`,$containerHeight:t=`0.9em`,$fontSize:n=`inherit`})=>{let[r,i]=T(n),o;return o=i===void 0?n:`${r}${i===``?`px`:i}`,a([`width:`,`;height:`,`;font-size:`,`;`],e,t,o)},({theme:e,$color:t=`inherit`})=>a([`color:`,`;`],ee({theme:e,value:t})),b,({$delayShow:e})=>{if(e&&e!==0)return a([`animation:`,` 1ms `,`ms linear 1 forwards;visibility:hidden;`],fe,e)}),Se=(0,O.forwardRef)(({width:e=`100%`,height:t=`100%`,isLight:n,...r},i)=>O.createElement(ye,Object.assign({ref:i,$isLight:n,$width:e,$height:t},r),`\xA0`));Se.displayName=`Skeleton`,Se.propTypes={width:k.default.string,height:k.default.string,isLight:k.default.bool};var Ce=function(e){let{duration:t=1250,delayMS:n=750,loop:r=!0}=e===void 0?{}:e,[i,a]=(0,O.useState)(0),[o,s]=(0,O.useState)(!1);return(0,O.useLayoutEffect)(()=>{let e,i,o,c=!1,l=()=>{c||(e=requestAnimationFrame(u))},u=()=>{a(Date.now()-i),l()},d=()=>{c||(o=setTimeout(()=>{cancelAnimationFrame(e),a(Date.now()-i),r&&d()},t),i=Date.now(),s(!0),l())},f=setTimeout(d,n);return()=>{c=!0,clearTimeout(f),clearTimeout(o),cancelAnimationFrame(e)}},[t,n,r]),{elapsed:Math.min(1,i/t),delayMS:n,delayComplete:o}},we=e=>{let{children:t,render:n=t,...r}=e;return O.createElement(O.Fragment,null,n(Ce(r)))};we.defaultProps={duration:1250,delayMS:750,loop:!0},we.propTypes={children:k.default.func,render:k.default.func,duration:k.default.number,loop:k.default.bool,delayMS:k.default.number};var Te={0:6,14:5,26:4,36:3,46:2,58:3,70:4,80:5,91:6},F={0:-90,8:-81,36:-30,41:-18,44:-8,48:0,55:22,63:53,64:62,66:67,68:78,69:90,71:99,73:112,74:129,76:138,78:159,79:180,81:190,83:207,84:221,86:226,88:235,90:243,99:270},Ee={0:0,13:2,26:13,53:86,58:90,63:89,64:88,66:86,68:83,69:81,71:76,73:70,74:62,76:58,78:47,79:37,81:31,83:23,84:16,88:10,89:7,98:1,99:0},De=`loaders.spinner`,Oe=100,ke=(e,t)=>Object.entries(e).reduce((e,n,r,i)=>{let[a,o]=n,[s,c]=i[r+1]||[Oe,i[0][1]],l=parseInt(s,10)-parseInt(a,10),u=t/(Oe-1)*l,d=o;e[a]=o;for(let n=0;n<l;n++)d+=(c-d)*(16.666666666666668/u),u=t/(Oe-1)*(l-n),e[parseInt(a,10)+n+1]=d;return e[s]=c,e},{}),Ae=(0,O.forwardRef)(({size:e=`inherit`,duration:t=1250,color:n=`inherit`,delayMS:r=750,...i},a)=>{let o=ke(Te,t),s=ke(F,t),c=ke(Ee,t),{elapsed:l,delayComplete:u}=Ce({duration:t,delayMS:r}),d=(l*100).toFixed(0),f=o[d],p=s[d],m=c[d];return!u&&r!==0?O.createElement(pe,{$width:`1em`,$height:`1em`,$fontSize:e},`\xA0`):O.createElement(xe,Object.assign({$color:n,$containerHeight:`1em`,$containerWidth:`1em`,$fontSize:e,"data-garden-id":De,$height:80,ref:a,$width:80},i),O.createElement(be,{$dasharrayValue:m,$strokeWidthValue:f,transform:`rotate(${p}, ${80/2}, ${80/2})`}))});Ae.displayName=`Spinner`,Ae.propTypes={size:k.default.any,duration:k.default.number,color:k.default.string,delayMS:k.default.number};var I=(e,t=!1)=>t?e.iconSizes.md:e.space.md,L=y(),je=(0,O.forwardRef)((e,t)=>(0,L.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,L.jsx)(`path`,{fill:`currentColor`,d:`M14.827 5.244a.834.834 0 0 1 1.179 1.179l-7.917 7.916a.833.833 0 0 1-1.178 0l-2.917-2.916a.834.834 0 0 1 1.179-1.179L7.5 12.571z`})})),R=de,Me=P,Ne=e(n());function Pe(e){return e&&e.ownerDocument||document}var Fe=(0,O.createContext)(void 0),Ie=()=>(0,O.useContext)(Fe),Le=(0,O.createContext)(void 0),Re=()=>(0,O.useContext)(Le),ze=`forms.input_label`,z=o.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||ze}))`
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
  width: ${e=>I(e.theme)};
  height: ${e=>I(e.theme)};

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
`,$e=(0,O.createContext)(void 0),et=()=>(0,O.useContext)($e),tt=O.forwardRef(({onSelect:e,isBare:t,isCompact:n,focusInset:r,validation:i,...a},o)=>{let c=Ie(),l=et(),u=a;c&&(u=c.getInputProps(u));let d=a.readOnly?s(e,e=>{e.currentTarget.select()}):e;return O.createElement(Ze,{ref:o,onSelect:d,...u,$isBare:t,$isCompact:l?l.isCompact:n,$focusInset:l&&r===void 0?!0:r,$validation:i})});tt.displayName=`Input`;function nt(e){return t=>{for(let n of e)it(n,t)}}function rt(e){return t=>{let n=[];for(let r of e){let e=it(r,t),i=typeof e==`function`;n.push(i?e:()=>it(r,null))}return()=>{for(let e of n)e()}}}function it(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}var at=parseInt(O.version.split(`.`)[0],10)>=19?rt:nt,ot=`forms.toggle_label`,st=e=>{let t=e.theme.space.base*10,n=t+e.theme.space.base*2;return a`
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
`,ft=O.forwardRef((e,t)=>{let{hasHint:n,setHasHint:r,getHintProps:i}=Ie()||{},a=Re();(0,O.useEffect)(()=>(!n&&r&&r(!0),()=>{n&&r&&r(!1)}),[n,r]);let o;o=a===`checkbox`?ut:a===`radio`?lt:a===`toggle`?dt:U;let s=e;return i&&(s=i(s)),O.createElement(o,{ref:t,...s})});ft.displayName=`Field.Hint`;var pt=o(V).attrs({"data-garden-id":`forms.radio_message`})`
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
`,gt={error:(0,O.forwardRef)((e,t)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,L.jsx)(`path`,{fill:`currentColor`,d:`M10 12.166a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6.333c.46 0 .833.374.833.834v3.75a.833.833 0 0 1-1.666 0v-3.75c0-.46.373-.834.833-.834`}),(0,L.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.667A8.333 8.333 0 1 1 1.667 10 8.333 8.333 0 0 1 10 1.667m0 1.666a6.667 6.667 0 1 0 0 13.334 6.667 6.667 0 0 0 0-13.334`})]})),warning:(0,O.forwardRef)((e,t)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,L.jsx)(`path`,{fill:`currentColor`,d:`M10 12.292a1.041 1.041 0 1 1 0 2.082 1.041 1.041 0 0 1 0-2.082m0-4.775c.46 0 .833.372.833.833v2.495a.833.833 0 0 1-1.667 0V8.35c0-.46.374-.833.834-.833`}),(0,L.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M7.844 3.738c.963-1.65 3.348-1.65 4.312 0l5.835 10.007c.97 1.664-.23 3.755-2.156 3.755H4.165c-1.926 0-3.126-2.09-2.156-3.755zm2.872.84a.83.83 0 0 0-1.433 0L3.45 14.585a.83.83 0 0 0 .716 1.248h11.67c.6 0 .988-.61.768-1.143l-.052-.105z`})]})),success:(0,O.forwardRef)((e,t)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,L.jsx)(`path`,{fill:`currentColor`,d:`M11.81 7.034a.833.833 0 1 1 1.381.932l-3.646 5.416a.833.833 0 0 1-1.28.124l-2.188-2.188a.834.834 0 0 1 1.179-1.178l1.472 1.471z`}),(0,L.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.666a8.334 8.334 0 1 1-.001 16.667A8.334 8.334 0 0 1 10 1.666m0 1.667a6.667 6.667 0 1 0 0 13.335 6.667 6.667 0 0 0 0-13.335`})]}))},_t=({validation:e,children:t,...n})=>{let r=e?gt[e]:void 0;return O.createElement(He,{"aria-hidden":!1,role:`img`,...n},r?O.createElement(r,null):t)};_t.displayName=`Field.MessageIcon`;var vt=O.forwardRef(({validation:e,validationLabel:t,children:n,...r},i)=>{let{hasMessage:a,setHasMessage:o,getMessageProps:s}=Ie()||{},c=Re();(0,O.useEffect)(()=>(!a&&o&&o(!0),()=>{a&&o&&o(!1)}),[a,o]);let l;l=c===`checkbox`?mt:c===`radio`?pt:c===`toggle`?ht:V;let u={$validation:e,$validationLabel:t,...r};s&&(u=s(u));let d=te(vt,u,`$validationLabel`,e,e!==void 0);return O.createElement(l,{ref:i,...u},!!e&&O.createElement(_t,{validation:e,"aria-label":d}),n)});vt.displayName=`Field.Message`;var yt=o((0,O.forwardRef)((e,t)=>(0,L.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`,ref:t,...e,children:(0,L.jsx)(`circle`,{cx:6,cy:6,r:2,fill:`currentColor`})}))).attrs({"data-garden-id":`forms.radio_svg`})`
  transition: opacity 0.25s ease-in-out;
  opacity: 0;

  ${We}:checked ~ ${B} > & {
    opacity: 1;
  }

  ${b};
`,bt=o((0,O.forwardRef)((e,t)=>(0,L.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`,ref:t,...e,children:(0,L.jsx)(`circle`,{cx:8,cy:8,r:6,fill:`currentColor`})}))).attrs({"data-garden-id":`forms.toggle_svg`})`
  transition: all 0.15s ease-in-out;

  ${b};
`,xt=o(je)`
  width: ${e=>I(e.theme,!0)};
  height: ${e=>I(e.theme,!0)};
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
`,St=o((0,O.forwardRef)((e,t)=>(0,L.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,L.jsx)(`path`,{fill:`currentColor`,d:`M14.032 2.5c.44 0 .818 0 1.13.025.33.027.657.087.973.247a2.5 2.5 0 0 1 1.092 1.093c.161.316.22.643.248.973.025.312.025.69.025 1.13v8.064c0 .44 0 .818-.025 1.13-.027.33-.087.657-.248.973a2.5 2.5 0 0 1-1.092 1.092c-.316.161-.644.22-.973.248-.312.025-.69.025-1.13.025H5.968c-.44 0-.818 0-1.13-.025-.33-.027-.657-.087-.973-.248a2.5 2.5 0 0 1-1.093-1.092c-.16-.316-.22-.644-.247-.973-.025-.312-.025-.69-.025-1.13V5.968c0-.44 0-.818.025-1.13.027-.33.087-.657.247-.973a2.5 2.5 0 0 1 1.093-1.093c.316-.16.643-.22.973-.247.312-.025.69-.025 1.13-.025z`})})))`
  width: ${e=>I(e.theme,!0)};
  height: ${e=>I(e.theme,!0)};
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${Ge}:indeterminate ~ ${H} > & {
    opacity: 1;
  }

  ${b};
`,Ct=O.forwardRef(({children:e,isRegular:t,...n},r)=>{let i=Ie(),a=qe(),o=Re(),c=a&&t===void 0?!0:t,l=n;if(i&&(l=i.getLabelProps(l),o===void 0)){let{setIsLabelActive:e,setIsLabelHovered:t}=i;l.onMouseUp=s(n.onMouseUp,()=>{e(!1)}),l.onMouseDown=s(n.onMouseDown,()=>{e(!0)}),l.onMouseEnter=s(n.onMouseEnter,()=>{t(!0)}),l.onMouseLeave=s(n.onMouseLeave,()=>{t(!1)})}return o===`radio`?O.createElement(B,{ref:r,...l,$isRegular:c},O.createElement(yt,null),e):o===`checkbox`?(l.onClick=s(l.onClick,e=>{let t=navigator?.userAgent.toLowerCase().indexOf(`firefox`)>-1;if(i&&t&&e.target instanceof Element){let t=e.target.getAttribute(`for`);if(!t)return;let n=document.getElementById(t);n&&n.type===`checkbox`&&(e.shiftKey&&(n.click(),n.checked=!0),n.focus())}}),O.createElement(H,{ref:r,...l,$isRegular:c},O.createElement(xt,null),O.createElement(St,null),e)):o===`toggle`?O.createElement(ct,{ref:r,...l,$isRegular:c},O.createElement(bt,null),e):O.createElement(z,{ref:r,...l,$isRegular:c},e)});Ct.displayName=`Field.Label`;var wt=O.forwardRef((e,t)=>{let[n,r]=(0,O.useState)(!1),[i,a]=(0,O.useState)(!1),[o,s]=(0,O.useState)(!1),[l,u]=(0,O.useState)(!1),{getInputProps:d,getMessageProps:f,...p}=c({idPrefix:e.id,hasHint:n,hasMessage:i}),m=(0,O.useMemo)(()=>({...p,getInputProps:d,getMessageProps:f,isLabelActive:o,setIsLabelActive:s,isLabelHovered:l,setIsLabelHovered:u,hasHint:n,setHasHint:r,hasMessage:i,setHasMessage:a}),[p,d,f,o,l,n,i]);return O.createElement(Fe.Provider,{value:m},O.createElement(Qe,{...e,ref:t}))});wt.displayName=`Field`;var W=wt;W.Hint=ft,W.Label=Ct,W.Message=vt;var Tt=(0,O.forwardRef)((e,t)=>(0,L.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,L.jsx)(`path`,{fill:`currentColor`,d:`M15.244 3.577a.834.834 0 0 1 1.179 1.178L11.178 10l5.245 5.244a.834.834 0 0 1-1.179 1.18L10 11.176l-5.244 5.245a.833.833 0 1 1-1.178-1.179L8.821 10 3.578 4.755a.832.832 0 1 1 1.178-1.178L10 8.821z`})})),Et=E,Dt=Se,Ot=Ae,kt=(0,O.createContext)(void 0),At=()=>{let e=(0,O.useContext)(kt);if(e===void 0)throw Error(`useModalContext must be used within a ModalsContext.Provider`);return e},jt=`modals.backdrop`,Mt=d`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`,Nt=o.div.attrs({"data-garden-id":jt})`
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
      animation: ${Mt} 0.15s ease-in;
    `:``};

  ${b};
`;Nt.propTypes={$isCentered:k.default.bool,$isAnimated:k.default.bool};var Pt=`modals.close`,Ft={top:2.5,side:6.5,size:10},It=o(P).attrs({"data-garden-id":Pt})`
  position: absolute;
  top: ${e=>e.theme.space.base*Ft.top}px;
  ${e=>e.theme.rtl?`left`:`right`}: ${e=>`${e.theme.space.base*Ft.side}px`};

  /*
   * Sizes the close icon (20px asset) to 20px. '&& > svg' raises specificity
   * above Garden's IconButton icon-slot rule (16px), which would otherwise
   * clamp the asset.
   */
  && > svg {
    width: ${e=>I(e.theme)};
    height: ${e=>I(e.theme)};
  }

  ${b};
`,Lt=o.div.attrs({"data-garden-id":`modals.header`})`
  display: block;
  position: ${e=>e.$isDanger&&`relative`};
  margin: 0;
  border-bottom: ${e=>e.theme.borders.sm};
  padding: ${e=>`${e.theme.space.base*5}px ${e.theme.space.base*10}px`};
  ${e=>e.$isCloseButtonPresent&&`padding-${e.theme.rtl?`left`:`right`}: ${e.theme.space.base*(Ft.size+Ft.side+2)}px;`} /* [1] */
  line-height: ${e=>v(e.theme.lineHeights.md,e.theme.fontSizes.md)};
  font-size: ${e=>e.theme.fontSizes.md};
  font-weight: ${e=>e.theme.fontWeights.semibold};

  ${({$isDanger:e,theme:t})=>a`
    border-bottom-color: ${f({theme:t,variable:`border.subtle`})};
    color: ${f({theme:t,variable:e?`foreground.danger`:`foreground.default`})};
  `};

  ${b};
`,Rt=o.div.attrs({"data-garden-id":`modals.body`})`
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
`,zt=o.span.attrs({"data-garden-id":`modals.footer_item`})`
  display: flex;
  margin-${e=>e.theme.rtl?`right`:`left`}: ${e=>e.theme.space.base*5}px;
  min-width: 0;

  &:first-child {
    margin-${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${b};
`,Bt=[`input:not([inert]):not([inert] *)`,`select:not([inert]):not([inert] *)`,`textarea:not([inert]):not([inert] *)`,`a[href]:not([inert]):not([inert] *)`,`area[href]:not([inert]):not([inert] *)`,`button:not([inert]):not([inert] *)`,`[tabindex]:not(slot):not([inert]):not([inert] *)`,`audio[controls]:not([inert]):not([inert] *)`,`video[controls]:not([inert]):not([inert] *)`,`[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)`,`details>summary:first-of-type:not([inert]):not([inert] *)`,`details:not([inert]):not([inert] *)`].join(`,`),Vt=typeof Element>`u`,Ht=Vt?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,Ut=!Vt&&Element.prototype.getRootNode?function(e){return e?.getRootNode?.call(e)}:function(e){return e?.ownerDocument},Wt=function(e,t){t===void 0&&(t=!0);var n=e?.getAttribute?.call(e,`inert`);return n===``||n===`true`||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):Wt(e.parentNode))},Gt=function(e){var t=e?.getAttribute?.call(e,`contenteditable`);return t===``||t===`true`},Kt=function(e,t,n){if(Wt(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(Bt));return t&&Ht.call(e,Bt)&&r.unshift(e),r=r.filter(n),r},qt=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!Wt(a,!1))if(a.tagName===`SLOT`){var o=a.assignedElements(),s=qt(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{Ht.call(a,Bt)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!Wt(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=qt(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}return r},Jt=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},Yt=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||Gt(e))&&!Jt(e)?0:e.tabIndex},Xt=function(e,t){var n=Yt(e);return n<0&&t&&!Jt(e)?0:n},Zt=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},Qt=function(e){return e.tagName===`INPUT`},$t=function(e){return Qt(e)&&e.type===`hidden`},en=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},tn=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},nn=function(e){if(!e.name)return!0;var t=e.form||Ut(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=tn(r,e.form);return!i||i===e},rn=function(e){return Qt(e)&&e.type===`radio`},an=function(e){return rn(e)&&!nn(e)},on=function(e){var t=e&&Ut(e),n=t?.host,r=!1;if(t&&t!==e){var i,a,o;for(r=!!((i=n)!=null&&(a=i.ownerDocument)!=null&&a.contains(n)||e!=null&&(o=e.ownerDocument)!=null&&o.contains(e));!r&&n;){var s,c;t=Ut(n),n=t?.host,r=!!((s=n)!=null&&(c=s.ownerDocument)!=null&&c.contains(n))}}return r},sn=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},cn=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=Ht.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(Ht.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=Ut(e);if(s&&!s.shadowRoot&&r(s)===!0)return sn(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(on(e))return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return sn(e);return!1},ln=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return Ht.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},un=function(e,t){return!(t.disabled||$t(t)||cn(t,e)||en(t)||ln(t))},dn=function(e,t){return!(an(t)||Yt(t)<0||!un(e,t))},fn=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},pn=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=Xt(a,i),s=i?pn(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(Zt).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},mn=function(e,t){return t||={},pn(t.getShadowRoot?qt([e],t.includeContainer,{filter:dn.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:fn}):Kt(e,t.includeContainer,dn.bind(null,t)))};function hn(e){return e&&e.ownerDocument||document}function gn(e){e===void 0&&(e=hn());try{var t=e.activeElement;return!t||!t.nodeName?null:t}catch{return e.body}}var _n=({focusOnMount:e=!0,restoreFocus:t=!0,environment:n,focusElem:r,containerRef:i}={containerRef:(0,O.createRef)()})=>{let a=(0,O.useRef)(null),[o,c]=(0,O.useState)(i.current);(0,O.useEffect)(()=>{i.current!==o&&c(i.current)});let l=(0,O.useCallback)(e=>{let t=e;r?r(t):t&&t.focus()},[r]),u=()=>{if(!o)throw Error(`Accessibility Error: You must apply the ref prop to your containing element.`)},d=()=>{let e=gn(n||document),t=o;return t.contains(e)?e:t},f=()=>{let e=mn(o);return{firstItem:e[0]||d(),lastItem:e[e.length-1]||d()}};return(0,O.useEffect)(()=>{let r=n||document;return a.current=gn(r),e&&l(o),()=>{let e=a.current!==r.body,n=a.current!==null;e&&n&&t&&l(a.current)}},[e,t,n,l,o]),{getContainerProps:({onKeyDown:e,...t}={})=>({onKeyDown:s(e,e=>{if(e.key!==S.TAB)return;u();let t=f();e.shiftKey&&(e.target===t.firstItem||e.target===o)&&(l(t.lastItem),e.preventDefault()),!e.shiftKey&&e.target===t.lastItem&&(l(t.firstItem),e.preventDefault())}),"data-garden-container-id":`containers.focusjail`,"data-garden-container-version":`2.0.22`,...t}),focusElement:l}},vn=({children:e,render:t=e,...n})=>O.createElement(O.Fragment,null,t(_n(n)));vn.propTypes={children:k.default.func,render:k.default.func,focusOnMount:k.default.bool,restoreFocus:k.default.bool,environment:k.default.any,containerRef:k.default.any.isRequired,focusElem:k.default.func},vn.defaultProps={focusOnMount:!0,restoreFocus:!0};var yn=({closeOnBlur:e,environment:t,focusOnMount:n,idPrefix:r,modalRef:i,onClose:a,restoreFocus:o})=>{let c=h(r),l=`${c}__title`,u=`${c}__content`,d=(0,O.useRef)(!1),f=(0,O.useRef)(!1),p=e=>{a?.(e)},m=({onMouseDown:e,onMouseUp:t,...n}={})=>{let r=`containers.modal`;return{onMouseDown:s(e,()=>{d.current=!0}),onMouseUp:s(t,e=>{let t=e.target,n=r===t.getAttribute(`data-garden-container-id`);!f.current&&n&&p(e),f.current=!1,setTimeout(()=>{d.current=!1})}),"data-garden-container-id":r,"data-garden-container-version":`2.0.0`,...n}},g=({role:n=`dialog`,onBlur:r,onKeyDown:a,onMouseDown:o,...c}={})=>({role:n===null?void 0:n,tabIndex:-1,"aria-modal":!0,"aria-labelledby":l,"aria-describedby":u,onBlur:s(r,e?e=>{let n=t||document,r=e.relatedTarget;(r===null||!i.current?.contains(r))&&setTimeout(()=>{let t=n.activeElement;d.current||i.current?.contains(t)||p(e)})}:void 0),onMouseDown:s(o,()=>{f.current=!0}),onKeyDown:s(a,e=>{e.key===S.ESCAPE&&p(e)}),...c}),_=({id:e=l,...t}={})=>({id:e,...t}),v=({id:e=u,...t}={})=>({id:e,...t}),y=({onClick:e,...t})=>({onClick:s(e,e=>{p(e)}),...t}),{getContainerProps:b}=_n({containerRef:i,focusOnMount:n,restoreFocus:o,environment:t});return{getBackdropProps:m,getModalProps:e=>b(g(e)),getTitleProps:_,getContentProps:v,getCloseProps:y,closeModal:p}},bn=({children:e,render:t=e,...n})=>O.createElement(O.Fragment,null,t(yn(n)));bn.propTypes={children:k.default.func,render:k.default.func,onClose:k.default.func,modalRef:k.default.any.isRequired,idPrefix:k.default.string,focusOnMount:k.default.bool,restoreFocus:k.default.bool,environment:k.default.any},bn.defaultProps={focusOnMount:!0,restoreFocus:!0};var xn=`modals.modal`,Sn=d`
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
`,Cn=o.div.attrs({"data-garden-id":xn})`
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
      animation: ${Sn} 0.3s ease-in;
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
`;Cn.propTypes={$isLarge:k.default.bool,$isAnimated:k.default.bool};var wn=(0,O.forwardRef)((e,t)=>{let{getContentProps:n}=At();return O.createElement(Rt,{...n(e),ref:t})});wn.displayName=`Modal.Body`;var Tn=(0,O.forwardRef)((e,t)=>{let{getCloseProps:n,setIsCloseButtonPresent:r}=At();(0,O.useEffect)(()=>(r(!0),()=>r(!1)));let i=te(Tn,e,`aria-label`,`Close modal`,e[`aria-describedby`]===void 0);return O.createElement(It,{...n({...e,"aria-label":i}),ref:t},O.createElement(Tt,null))});Tn.displayName=`Modal.Close`;var En=o.div.attrs({"data-garden-id":`modals.footer`})`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: flex-end;
  border-top: ${e=>e.$isLarge&&`${e.theme.borders.sm} ${f({theme:e.theme,variable:`border.default`})}`};
  padding: ${e=>e.$isLarge?`${e.theme.space.base*8}px ${e.theme.space.base*10}px`:`${e.theme.space.base*5}px ${e.theme.space.base*10}px ${e.theme.space.base*8}px`};

  ${b};
`,Dn=O.forwardRef((e,t)=>{let{isLarge:n}=At();return O.createElement(En,{ref:t,$isLarge:n,...e})});Dn.displayName=`Modal.Footer`;var On=O.forwardRef((e,t)=>O.createElement(zt,{ref:t,...e}));On.displayName=`Modal.FooterItem`;var kn=o((0,O.forwardRef)((e,t)=>(0,L.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,L.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.666a8.334 8.334 0 1 1-.001 16.667A8.334 8.334 0 0 1 10 1.666m0 10.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m0-6.333a.834.834 0 0 0-.833.834V10a.833.833 0 1 0 1.666 0V6.667A.834.834 0 0 0 10 5.833`})})))`
  position: absolute;
  top: ${e=>e.theme.space.md};
  ${e=>e.theme.rtl?`right`:`left`}: ${e=>`${e.theme.space.sm}`};
  width: ${e=>I(e.theme)};
  height: ${e=>I(e.theme)};
`,An=(0,O.forwardRef)(({children:e,isDanger:t,tag:n=`div`,...r},i)=>{let{isCloseButtonPresent:a,hasHeader:o,setHasHeader:s,getTitleProps:c}=At();return(0,O.useEffect)(()=>(!o&&s&&s(!0),()=>{o&&s&&s(!1)}),[o,s]),O.createElement(Lt,{...c(r),as:n,$isCloseButtonPresent:a,$isDanger:t,ref:i},!!t&&O.createElement(kn,null),e)});An.displayName=`Modal.Header`,An.propTypes={isDanger:k.default.bool,tag:k.default.any};function jn(e){return`nodeType`in e&&e.nodeType===document.DOCUMENT_NODE}function Mn(e){return`window`in e&&e.window===e?e:jn(e)&&e.defaultView||!1}function Nn(e){var t=Pe(e);return t&&t.defaultView||window}function Pn(e,t){return Nn(e).getComputedStyle(e,t)}var Fn=/([A-Z])/g;function In(e){return e.replace(Fn,`-$1`).toLowerCase()}var Ln=/^ms-/;function Rn(e){return In(e).replace(Ln,`-ms-`)}var zn=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function Bn(e){return!!(e&&zn.test(e))}function Vn(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(Rn(t))||Pn(e).getPropertyValue(Rn(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(Rn(i)):Bn(i)?r+=i+`(`+a+`) `:n+=Rn(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var Hn=!!(typeof window<`u`&&window.document&&window.document.createElement),Un;function Wn(e){if((!Un&&Un!==0||e)&&Hn){var t=document.createElement(`div`);t.style.position=`absolute`,t.style.top=`-9999px`,t.style.width=`50px`,t.style.height=`50px`,t.style.overflow=`scroll`,document.body.appendChild(t),Un=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Un}var Gn=e=>{let t=Pe(e),n=Nn(t),r=e&&e.tagName.toLowerCase()===`body`;if(!Mn(t)&&!r)return e.scrollHeight>e.clientHeight;let i=n.getComputedStyle(t.body),a=parseInt(i.getPropertyValue(`margin-left`),10),o=parseInt(i.getPropertyValue(`margin-right`),10);return a+t.body.clientWidth+o<n.innerWidth},Kn=(0,O.forwardRef)(({backdropProps:e,children:t,onClose:n,isLarge:r,isCentered:i=!0,isAnimated:a=!0,id:o,appendToNode:s,focusOnMount:c,restoreFocus:u,...d},f)=>{let p=(0,O.useContext)(l),m=(0,O.useRef)(null),h=re(p),[g,_]=(0,O.useState)(!1),[v,y]=(0,O.useState)(!1),{getBackdropProps:b,getModalProps:x,getTitleProps:S,getContentProps:C,getCloseProps:w}=yn({idPrefix:o,onClose:n,modalRef:m,focusOnMount:c,restoreFocus:u,environment:h});(0,O.useEffect)(()=>{if(!h)return;let e=h.querySelector(`html`),t=h.querySelector(`body`),n,r;if(t){if(Gn(t)){let e=Wn(),n=parseInt(Vn(t,`paddingRight`)||`0`,10);r=t.style.paddingRight,t.style.paddingRight=`${n+e}px`}return e&&(n=e.style.overflow,e.style.overflow=`hidden`),()=>{e&&(e.style.overflow=n),t.style.paddingRight=r}}},[h]);let T=(0,O.useMemo)(()=>{if(s)return s;if(h)return h.body},[s,h]),ee=(0,O.useMemo)(()=>({isLarge:r,isCloseButtonPresent:g,hasHeader:v,setHasHeader:y,getTitleProps:S,getContentProps:C,getCloseProps:w,setIsCloseButtonPresent:_}),[r,v,g,S,C,w]),E=x({"aria-describedby":void 0,...v?{}:{"aria-labelledby":void 0}}),D=v?`aria-labelledby`:`aria-label`,ne=v?E[`aria-labelledby`]:`Modal dialog`,k=v?E[`aria-labelledby`]:d[`aria-label`],A={[D]:te(Kn,{[D]:k},D,ne,m.current!==null)};return T?(0,Ne.createPortal)(O.createElement(kt.Provider,{value:ee},O.createElement(Nt,{$isCentered:i,$isAnimated:a,...b(e)},O.createElement(Cn,{$isCentered:i,$isAnimated:a,$isLarge:r,...E,...A,...d,ref:at([f,m])},t))),T):null});Kn.displayName=`Modal`,Kn.propTypes={backdropProps:k.default.object,isLarge:k.default.bool,isAnimated:k.default.bool,isCentered:k.default.bool,focusOnMount:k.default.bool,restoreFocus:k.default.bool,onClose:k.default.func,appendToNode:k.default.any};var G=Kn;G.Body=wn,G.Close=Tn,G.Footer=Dn,G.FooterItem=On,G.Header=An;var qn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M9.442 6.904v9.294H1.75l7.692-9.294Zm0-3.334a3.857 3.857 0 0 1-3.846 3.846A3.857 3.857 0 0 1 1.75 3.57h7.692Zm1.282 12.63a3.857 3.857 0 0 1 3.846-3.847 3.857 3.857 0 0 1 3.847 3.846h-7.693Zm0-3.334V3.57h7.693l-7.693 9.295Z`})]})),Jn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M4.629 1.279A.398.398 0 0 0 4.247 1a.405.405 0 0 0-.382.279L3.537 2.3c-.158.46-.53.83-.988.984l-1.026.344a.4.4 0 0 0-.273.382c0 .17.115.323.278.377.106.039.236.078.379.12.449.134 1.013.303 1.253.585.282.237.444.785.577 1.23.045.152.086.292.128.404.103.366.66.366.764 0l.322-1.027c.153-.454.524-.825.982-.978l1.043-.334c.365-.103.365-.66 0-.764L5.95 3.3c-.768-.221-1.007-1.004-1.22-1.699-.034-.11-.067-.219-.101-.322ZM8.75 2.818c0-.452.366-.818.818-.818h.864c.452 0 .818.366.818.818V4h4.614c.903 0 1.636.733 1.636 1.637V7a1.5 1.5 0 0 1 0 3v6.364c0 .903-.733 1.636-1.636 1.636H4.136A1.636 1.636 0 0 1 2.5 16.364V10a1.5 1.5 0 0 1-.124-2.995c.02.065.043.132.066.197.293.914 1.135 1.298 1.805 1.298.68 0 1.536-.396 1.817-1.34l.309-.984.001-.002a.086.086 0 0 1 .033-.03l1.01-.323c.94-.283 1.333-1.14 1.333-1.816V2.818Zm-2 8.682a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Zm7.75-1.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0Zm-2 3.25h-5V15h5v-1.5Z`})]})),Yn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M12.5833 13.6667C13.0436 13.6667 13.4167 14.0398 13.4167 14.5 13.4167 14.9602 13.0436 15.3333 12.5833 15.3333H7.16667C6.70643 15.3333 6.33333 14.9602 6.33333 14.5 6.33333 14.0398 6.70643 13.6667 7.16667 13.6667H12.5833ZM9.66667 10.3333C10.1269 10.3333 10.5 10.7064 10.5 11.1667 10.5 11.6269 10.1269 12 9.66667 12H7.16667C6.70643 12 6.33333 11.6269 6.33333 11.1667 6.33333 10.7064 6.70643 10.3333 7.16667 10.3333H9.66667Z`}),(0,L.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M9.8099 2C10.4728 2.00006 11.1087 2.26365 11.5775 2.73242L15.6009 6.75586C16.0697 7.22466 16.3333 7.86049 16.3333 8.52344V16.1667C16.3333 17.5474 15.2141 18.6667 13.8333 18.6667H5.5C4.1193 18.6667 3 17.5474 3 16.1667V4.5C3 3.11929 4.11929 2 5.5 2H9.8099ZM5.5 3.66667C5.03976 3.66667 4.66667 4.03976 4.66667 4.5V16.1667C4.66667 16.6269 5.03975 17 5.5 17H13.8333C14.2936 17 14.6667 16.6269 14.6667 16.1667V8.66667H12.1667C10.7859 8.66667 9.66667 7.54737 9.66667 6.16667V3.66667H5.5ZM11.3333 6.16667C11.3333 6.62691 11.7064 7 12.1667 7H13.4883L11.3333 4.84505V6.16667Z`})]})),Xn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M5 2.5h10A2.5 2.5 0 0 1 17.5 5v5h-4.272a.833.833 0 0 0-.807.626 2.501 2.501 0 0 1-4.842 0A.833.833 0 0 0 6.772 10H2.5V5A2.5 2.5 0 0 1 5 2.5Z M17.5 11.667V15a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 15v-5 1.667h3.68a4.167 4.167 0 0 0 7.64 0h3.68Z`})]})),Zn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M15.739 1.954a.324.324 0 0 0-.644 0c-.088.762-.315 1.284-.669 1.639-.354.354-.877.58-1.64.668a.324.324 0 0 0 .002.644c.748.085 1.283.311 1.647.668.361.355.592.877.659 1.632a.324.324 0 0 0 .646-.001c.064-.742.294-1.275.658-1.64.364-.363.898-.594 1.64-.658a.324.324 0 0 0 0-.645c-.754-.067-1.276-.298-1.631-.66-.357-.363-.584-.898-.668-1.647ZM9.995 4.073a.833.833 0 0 0-1.656-.002c-.226 1.96-.808 3.303-1.72 4.215-.911.912-2.255 1.494-4.215 1.72a.833.833 0 0 0 .002 1.655c1.926.219 3.3.8 4.236 1.718.93.913 1.522 2.255 1.695 4.195a.833.833 0 0 0 1.66-.002c.165-1.907.757-3.28 1.693-4.215.936-.936 2.308-1.528 4.215-1.693a.833.833 0 0 0 .002-1.66c-1.94-.173-3.282-.766-4.194-1.696-.918-.934-1.5-2.309-1.718-4.235Z`})]})),Qn=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10.0001 1.66663C14.6024 1.66663 18.3334 5.39758 18.3334 9.99996C18.3334 14.6023 14.6024 18.3333 10.0001 18.3333C5.39771 18.3333 1.66675 14.6023 1.66675 9.99996C1.66675 5.39758 5.39771 1.66663 10.0001 1.66663ZM12.9656 6.80904C12.5838 6.55213 12.0662 6.65292 11.8092 7.03447L8.72733 11.6113L7.25594 10.14C6.93051 9.81446 6.40299 9.81446 6.07756 10.14C5.75211 10.4654 5.75211 10.9929 6.07756 11.3183L8.26506 13.5058C8.44116 13.6819 8.687 13.7699 8.93483 13.7459C9.18241 13.7218 9.40616 13.5885 9.54516 13.3821L13.191 7.96545C13.4479 7.58375 13.3472 7.0661 12.9656 6.80904Z`})]})),K=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M17.12 4.203a.834.834 0 0 1 1.178 1.178L6.838 16.84a.833.833 0 0 1-1.177 0l-3.75-3.75-.057-.064a.834.834 0 0 1 1.172-1.173l.063.058 3.161 3.161 10.87-10.87Z`})]})),$n=(0,O.forwardRef)(({title:e,titleId:t,...n},r)=>(0,L.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,L.jsx)(`title`,{id:t,children:e}):null,(0,L.jsx)(`path`,{fill:`currentColor`,d:`M11.91 2.744a.834.834 0 0 1 1.18 1.178L7.6 9.41a.834.834 0 0 0 0 1.18l5.488 5.488.058.063a.834.834 0 0 1-1.173 1.172l-.063-.057-5.489-5.488a2.5 2.5 0 0 1 0-3.535v-.001l5.489-5.488Z`})]})),er=`/assets/aig-website-snapshot-BQThsfF-.png`,tr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='96'%20height='96'%20viewBox='0%200%2096%2096'%20fill='none'%20role='img'%20aria-label='Swift%20Finance'%3e%3cdefs%3e%3clinearGradient%20id='sf-bg'%20x1='12'%20y1='8'%20x2='84'%20y2='88'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%235B4FCF'/%3e%3cstop%20offset='1'%20stop-color='%234338CA'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='96'%20height='96'%20rx='22'%20fill='url(%23sf-bg)'/%3e%3cpath%20d='M58%2028H38c-6.6%200-12%204.5-12%2010.5%200%205.2%203.6%209.2%209%2010.8l14%204.2c2.4.7%204%202.4%204%204.5%200%202.8-2.4%205-5.5%205H34v8h25.5c7.2%200%2013-5.2%2013-11.5%200-5.8-4-10.2-10-12l-14-4.2c-2.2-.6-3.5-2.2-3.5-4.2%200-2.5%202.1-4.6%204.8-4.6H58V28z'%20fill='%23fff'%20/%3e%3c/svg%3e`,nr=`/assets/joes-coffee-cover-5xy3CllZ.png`,rr=`/assets/joes-coffee-logo-PtJ0f7eV.png`,ir=/swiftfinance/i;function ar(e=``,t=``){let n=`${e} ${t}`.toLowerCase();return!n.trim()||ir.test(n)||/finance|fintech|lending|loan|bank|insur|saas|software|b2b/i.test(n)&&!/shop|store|retail|coffee|cafe|fashion|wear|apparel|athletics|commerce/i.test(n)?!1:/retail|shop|store|wear|fashion|coffee|cafe|athletics|apparel|commerce|e-?commerce|boutique|merch|marketplace/i.test(n)}var or=`forgeathletics.com`;function sr(e){return e.split(/\s+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function cr(e=``){let t=String(e).trim();if(!t)return`example.com`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./i,``)}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]||`example.com`}}function lr(e){let t=e.split(`.`)[0]||`your business`;if(ir.test(t)||ir.test(e))return`Swift Finance`;let n=t.replace(/[-_]+/g,` `);if(/coffee/i.test(n)&&!/\s/.test(n)){let e=n.replace(/coffee/i,``);return e.toLowerCase().endsWith(`s`)?`${sr(e.slice(0,-1))}'s Coffee`:`${sr(e)} Coffee`}return sr(n)}function ur(e){let t=e.match(/^(.+?)(?:'s|’s)\b/);if(t)return t[1];let n=e.split(/\s+/)[0];return n&&n.length>1&&n.toLowerCase()!==`the`?n:`there`}var dr=[{short:`Crawl`,activity:`Opening your website`,detail:`Web crawler is reading your public pages`,done:`Site opened`,phase:`crawl`,ms:9e3},{short:`Enrich`,activity:`Gathering company details`,detail:`Matching industry, location, and team size`,done:`Company details found`,phase:`enrich`,ms:7e3},{short:`Build`,activity:`Setting up knowledge, tickets, and your AI agent`,detail:`Drafting help articles, a first ticket view, and agent answers`,done:`Workspace pieces ready`,phase:`build`,ms:9e3},{short:`Profile`,activity:`Writing what we know about your business`,detail:`Preparing an editable profile for your Trial`,done:`Profile ready`,phase:`profile`,ms:5e3}],fr=[{short:`Crawl`,activity:`Opening your website`,detail:`Web crawler is reading your public pages`,done:`Site opened`,phase:`crawl`,ms:6e3},{short:`Channels`,activity:`Setting up support channels for your customers`,detail:`Matching industry, location, and team size`,done:`Support channels ready`,phase:`enrich`,ms:7e3},{short:`Views`,activity:`Creating views and ticket fields related to your business`,detail:`Shaping ticket views and fields for retail`,done:`Views and fields ready`,phase:`build`,ms:7e3},{short:`Skills`,activity:`Creating starter retail skills to automate 35% of your contacts`,detail:`Shopping assistant · “Where is my order” · Returns, refunds, and exchanges`,done:`Retail skills ready`,phase:`skills`,ms:8e3,nestSkills:!0}],pr=[`Shopping assistant`,`“Where is my order”`,`Returns, refunds, and exchanges`],mr={accent:`#4F46E5`,accentSoft:`#EEF2FF`,accentMute:`rgba(79, 70, 229, 0.12)`,glow:`rgba(79, 70, 229, 0.14)`,glowAccent:`rgba(99, 102, 241, 0.12)`,latte:`#F5F3FF`,caramel:`#6366F1`,chrome:`#E8E6F8`,chromeBorder:`rgba(99, 102, 241, 0.22)`,useAssets:!0,logo:tr,cover:er,logoScale:1,coverZoom:`center top`},hr={accent:`#4a2f24`,accentSoft:`#f3ebe4`,accentMute:`rgba(74, 47, 36, 0.12)`,glow:`rgba(74, 47, 36, 0.14)`,glowAccent:`rgba(139, 90, 60, 0.12)`,latte:`#f7f1eb`,caramel:`#9a6b4a`,chrome:`#ebe4dc`,chromeBorder:`rgba(154, 107, 74, 0.22)`,useAssets:!0,logo:rr,cover:nr,logoScale:1.58,coverZoom:`50% 18%`};function gr(e){let t=`Swift Finance`;return{host:e,brand:t,userName:`Alex`,description:`Swift Finance is a financial technology company that provides construction loan management software designed to simplify and automate the lending process for real estate developers and financial institutions.`,industry:`Fintech / Construction Lending`,subIndustry:`B2B SaaS`,location:`United States`,employees:`51–200`,tags:[`swiftfinance.io`,`Fintech / Construction Lending`,`Real estate developers`,`Financial institutions`,`B2B SaaS`],supportEmail:`support@swiftfinance.io`,overviewTitle:`Welcome to ${t}`,overviewBody:`Swift Finance helps lenders and developers move draw requests, inspections, and compliance steps forward without spreadsheet chaos.`,articles:[{title:`How draw requests work`,sub:`Just drafted`},{title:`Lender dashboard overview`,sub:`Just drafted`},{title:`Onboarding developers & borrowers`,sub:`Just drafted`}],setupBeats:dr,ticketSubject:`Status update on draw request #1042?`,ticketReply:`Your draw request is in review. Inspection photos are attached and the lender team will post funding within 2 business days once approved.`,ticketFrom:`From Jordan · just now`,agentName:`${t} Assistant`,dockTitle:`Ask your AI agent questions`,agentSub:`Grounded in your knowledge`,agentGreeting:`Hi there. Questions about draw requests, lender access, or onboarding? I can help.`,intents:[`Answer lending workflow questions`,`Guide users to the right policy`,`Escalate to a human`],sources:[e,`Help center`],suggestedQuestions:[`How do draw requests work?`,`Who can access the lender dashboard?`],coverHint:`From your website`,logoInitial:`S`,isRetail:!1,brandTheme:mr}}function _r(e=`swiftfinance.io`){let t=cr(e);if(ir.test(t))return gr(t);let n=lr(t),r=ur(n),i=/coffee|cafe|roast|espresso/i.test(t+n),a=ar(t,n),o=i?`Neighborhood coffee shops and cafes serving drinks, memberships, and everyday customer questions across local storefronts.`:a?`${n} is a retail business serving customers online and in-store — products, orders, and everyday support questions.`:`Customer support and answers for people who visit ${t}.`,s=a?`Retail`:i?`Food & Beverage`:`Business services`,c=i?`Coffee shops`:a?`Consumer retail`:`Customer support`;return{host:t,brand:n,userName:r,description:o,industry:s,subIndustry:c,location:i||a?`United States`:`—`,employees:i?`11–50`:a?`51–200`:`—`,tags:[t,s,...i?[`Cafe owners`,`Local customers`,c]:a?[`Shopping`,`Orders`,c]:[c]].filter(e=>e&&e!==`—`),isRetail:a,retailSkills:a?[`Shopping assistant`,`“Where is my order”`,`Returns, refunds, and exchanges`]:[],supportEmail:i?`support@joescoffee.zendesk.com`:`support@${t}`,overviewTitle:`Welcome to ${n}`,overviewBody:i?`${n} helps neighborhood shops serve great drinks with less wait.`:`${n} helps customers get answers fast.`,articles:i?[{title:`Membership & rewards`,sub:`Just drafted`},{title:`Store hours & locations`,sub:`Just drafted`},{title:`Gift cards & catering`,sub:`Just drafted`}]:[{title:`About ${n}`,sub:`Just drafted`},{title:`Getting started with support`,sub:`Just drafted`},{title:`Contact & hours`,sub:`Just drafted`}],setupBeats:dr.map(e=>e.short===`Crawl`?{...e,activity:`Opening ${t}`,detail:`Web crawler is reading ${t}`}:e),ticketSubject:a?`Where is my order #4821?`:`Question about ${n}`,ticketReply:a?`Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`:`Thanks for reaching out! Here's what I found, and next steps if you still need help.`,ticketFrom:`From Maya · just now`,agentName:`${n} Assistant`,dockTitle:`Ask your AI agent questions`,agentSub:`Grounded in your knowledge`,agentGreeting:`Hi there. Got a question about ${n}? I'm here to help.`,intents:a?[`Answer product questions`,`Help with orders`,`Escalate to a human`]:[`Answer common questions`,`Point people to the right help`,`Escalate to a human`],sources:[t,`Help center`],suggestedQuestions:i?[`What are your store hours?`,`Do you offer catering?`]:a?[`Where is my order?`,`How do returns work?`]:[`What does ${n} help with?`,`How do I contact support?`],coverHint:`From your website`,logoInitial:n.trim().charAt(0).toUpperCase()||`Z`,brandTheme:i?hr:null}}var vr=[{id:`01-welcome-title`,label:`01 — Welcome · title`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!1}},{id:`02-welcome-subline`,label:`02 — Welcome · subline + spinner`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!0,showWebsite:!1}},{id:`03-welcome-form-enter`,label:`03 — Welcome · form entering`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`04-welcome-form`,label:`04 — Welcome · website form`,stage:`onboarding`,onboarding:{step:`welcome`,showSubline:!1,showWebsite:!0}},{id:`05-setup-skeleton-loading-1`,label:`05 — Setup · opening the website`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:800}},{id:`06-setup-snapshot`,label:`06 — Setup · snapshot captured, reading pages`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:3200}},{id:`07-setup-snapshot-overlay`,label:`07 — Setup · company identified`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:5e3}},{id:`08-setup-card-1-loading-2`,label:`08 — Setup · drafting knowledge (2 of 3)`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:10800}},{id:`09-setup-card-2-loading-3`,label:`09 — Setup · training the agent`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:16600}},{id:`10-setup-cards-3`,label:`10 — Setup · writing the first ticket`,stage:`onboarding`,onboarding:{step:`generating`,buildMs:2e4}},{id:`11-review`,label:`11 — Review · profile + Test your AI agent`,stage:`onboarding`,onboarding:{step:`review`,sitePreviewReady:!1,showCrawlSkeleton:!1,laborIndex:3,laborStatuses:[`done`,`done`,`done`,`done`]}},{id:`12-launchpad-floater`,label:`12 — Launchpad · floater`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!1,showConfetti:!1}},{id:`13-launchpad-agent`,label:`13 — Launchpad · agent dock`,stage:`launchpad`,launchpad:{showFloater:!0,showAgentDock:!0,showConfetti:!1}}];function yr(e=``){try{let t=new URLSearchParams(e).get(`v11Frame`);return t&&vr.find(e=>e.id===t)||null}catch{return null}}var br={canvas:e=>f({theme:e,variable:`background.subtle`}),surface:e=>f({theme:e,variable:`background.default`}),recessed:e=>f({theme:e,variable:`background.recessed`}),titleFg:e=>f({theme:e,variable:`foreground.default`}),bodyFg:e=>f({theme:e,variable:`foreground.subtle`}),labelFg:e=>f({theme:e,variable:`foreground.subtle`}),emphasis:e=>f({theme:e,variable:`background.emphasis`}),onEmphasis:e=>f({theme:e,variable:`foreground.onEmphasis`}),link:e=>f({theme:e,variable:`foreground.primary`}),border:e=>f({theme:e,variable:`border.default`}),logoFg:e=>f({theme:e,hue:`chromeHue`,light:{shade:800},dark:{shade:500}}),success:e=>f({theme:e,variable:`foreground.success`}),successSoft:e=>f({theme:e,variable:`background.success`}),successBorder:e=>f({theme:e,variable:`border.success`}),setup:e=>f({theme:e,hue:`purple`,light:{shade:600},dark:{shade:400}}),setupSoft:e=>f({theme:e,hue:`purple`,light:{shade:100},dark:{shade:1100}}),setupBorder:e=>f({theme:e,hue:`purple`,light:{shade:600},dark:{shade:400},transparency:e.opacity[400]}),setupMuted:e=>f({theme:e,hue:`purple`,light:{shade:700},dark:{shade:300}}),agentBg:e=>f({theme:e,variable:`background.emphasis`}),chatBg:e=>f({theme:e,variable:`background.recessed`})};function q(e,t){return br[t](e)}var J={xxl:a`
    font-size: ${({theme:e})=>e.fontSizes.xl};
    line-height: ${({theme:e})=>e.lineHeights.xl};
  `,md:a`
    font-size: ${({theme:e})=>e.fontSizes.md};
    line-height: ${({theme:e})=>e.lineHeights.md};
  `,sm:a`
    font-size: ${({theme:e})=>e.fontSizes.sm};
    line-height: ${({theme:e})=>e.lineHeights.sm};
  `},xr=400,Sr=`swiftfinance.io`,Cr=2200,wr=d`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Tr=d`
  from { opacity: 0; }
  to { opacity: 1; }
`,Er=d`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Dr=d`
  from {
    opacity: 0;
    transform: translateY(0.15em);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Y=d`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Or=o.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom, 0px));
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow: hidden;
  animation: ${Tr} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,kr=o.div`
  min-height: 100dvh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({theme:e})=>q(e,`canvas`)};
  color: ${({theme:e})=>q(e,`titleFg`)};
  position: relative;
  overflow: hidden;
  font-family: ${({theme:e})=>e?.fonts?.system||`system-ui, sans-serif`};

  /* The setup card grows as rows complete; pin it so the title doesn't drift. */
  ${({$anchorTop:e,$modal:t})=>e&&!t&&a`
      justify-content: flex-start;
      padding-top: clamp(40px, 10vh, 96px);
    `}

  ${({$modal:e})=>e&&a`
      /* Stretch to content; never scroll. */
      min-height: 0;
      height: auto;
      justify-content: flex-start;
      width: min(480px, calc(100vw - 32px));
      max-height: calc(100dvh - 32px);
      margin: 0;
      padding: 16px 18px 18px;
      border-radius: 16px;
      box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
      overflow: hidden;
      animation: ${Er} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Ar=o.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  z-index: 0;
  width: min(1600px, 220vw);
  height: min(720px, 70vh);
  transform: translateX(-50%);
  pointer-events: none;
  user-select: none;
  background: radial-gradient(
    ellipse 78% 95% at 50% 100%,
    rgba(198, 232, 161, 0.72) 0%,
    rgba(198, 232, 161, 0.42) 22%,
    rgba(232, 245, 214, 0.22) 45%,
    rgba(244, 245, 245, 0) 72%
  );

  ${({$modal:e})=>e&&a`
      width: min(720px, 180%);
      height: min(360px, 55%);
      background: radial-gradient(
        ellipse 80% 100% at 50% 100%,
        rgba(198, 232, 161, 0.65) 0%,
        rgba(198, 232, 161, 0.32) 28%,
        rgba(232, 245, 214, 0.14) 50%,
        rgba(255, 255, 255, 0) 72%
      );
    `}
`,jr=o.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${({theme:e})=>q(e,`logoFg`)};
  /* Flora 8px rhythm: tighter mark → title than prior 16px */
  padding: ${({$modal:e})=>`0 0 12px`};
  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;
  }
`,Mr=o.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({theme:e})=>q(e,`logoFg`)};
`,Nr=o(Et)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;

  && > * {
    transition: width 0.6s ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    && > * {
      transition: none;
    }
  }
`,Pr=o(Me)`
  position: absolute !important;
  z-index: 3;
  top: ${({$modal:e})=>e?`12px`:`16px`};
  left: ${({$modal:e})=>e?`12px`:`24px`};
`,Fr=o.div`
  position: relative;
  z-index: 1;
  width: 100%;
  /* Welcome stays narrow. Setup and review share the two-column width. */
  max-width: ${({$modal:e,$wide:t})=>e?`420px`:t?`960px`:`480px`};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: ${({$welcome:e,$modal:t})=>e||t?`0`:`clamp(8px, 3vh, 24px)`};
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({$welcome:e,$modal:t})=>e&&t?1:`none`};
  min-height: ${({$welcome:e,$modal:t})=>e&&t?`400px`:`auto`};
  animation: ${wr} 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ir=o.div`
  position: relative;
  width: 100%;
  flex: ${({$modal:e})=>e?1:`none`};
  min-height: ${({$modal:e})=>e?`400px`:`auto`};
  display: flex;
  flex-direction: column;
  justify-content: center;
`,Lr=o.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-sizing: border-box;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  width: 100%;
  margin: 0 auto;
  gap: 0;
`,Rr=o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`,zr=o.h1`
  margin: 0;
  white-space: nowrap;
  /* Flora XXL page title (Garden-matched from TrialWelcome) */
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${({theme:e})=>q(e,`titleFg`)};

  @media (max-width: 380px) {
    white-space: normal;
    text-wrap: balance;
  }
`,Br=o.span`
  display: inline-block;
  animation: ${Dr} 0.45s ease-out both;
  animation-delay: ${({$delay:e})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vr=o.p`
  margin: 16px 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({theme:e})=>q(e,`bodyFg`)};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({$hide:e})=>e?`0`:`4.5em`};
  opacity: ${({$hide:e})=>+!e};
  transform: translateY(${({$hide:e})=>e?`-6px`:`0`});
  animation: ${Y} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition:
    opacity 0.45s ease,
    max-height 0.55s ease,
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 420px) {
    white-space: normal;
    text-wrap: balance;
    max-width: 32ch;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,Hr=o.div`
  margin-top: 18px;
  flex-shrink: 0;
  animation: ${Y} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ur=o.p`
  margin: ${({$show:e})=>e?`8px 0 0`:`0`};
  max-width: 100%;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({theme:e})=>q(e,`bodyFg`)};
  text-align: center;
  text-wrap: balance;
  opacity: ${({$show:e})=>+!!e};
  max-height: ${({$show:e})=>e?`6em`:`0`};
  overflow: hidden;
  transform: translateY(${({$show:e})=>e?`0`:`6px`});
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    max-height 0.5s ease,
    margin 0.4s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: ${({$show:e})=>+!!e};
    transform: none;
    max-height: ${({$show:e})=>e?`6em`:`0`};
  }
`,Wr=o.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  /* Section break: title cluster → field (Flora 8×3) */
  margin-top: ${({$show:e})=>e?`24px`:`0`};
  pointer-events: ${({$show:e})=>e?`auto`:`none`};

  > * {
    opacity: 0;
    transform: translateY(12px);
  }

  ${({$show:e})=>e&&a`
      > * {
        animation: ${Y} 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      > *:nth-child(1) {
        animation-delay: 0.05s;
      }
      > *:nth-child(2) {
        animation-delay: 0.14s;
      }
      > *:nth-child(3) {
        animation-delay: 0.22s;
      }
      > *:nth-child(4) {
        animation-delay: 0.3s;
      }
      > *:nth-child(5) {
        animation-delay: 0.38s;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    > * {
      opacity: ${({$show:e})=>+!!e};
      transform: none;
      animation: none !important;
    }
  }
`,Gr=o.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: ${({theme:e})=>e.space.sm};
`,Kr=o(R)`
  && {
    align-self: center;
    height: auto;
    min-height: 0;
    margin-top: ${({theme:e})=>e.space.xs};
    font-size: ${({theme:e})=>e.fontSizes.sm};
    line-height: ${({theme:e})=>e.lineHeights.sm};
  }
`,qr=o.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({$modal:e})=>e?`0`:`0 16px`};
  text-align: center;
`,Jr=o.h1`
  margin: 0;
  ${J.xxl}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
  text-wrap: balance;
`,Yr=o.p`
  margin: 8px auto 0;
  max-width: 100%;
  ${J.md}
  color: ${({theme:e})=>q(e,`bodyFg`)};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({$reserve:e})=>e?`hidden`:`visible`};
`,Xr=o.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Arrives after the panel acknowledges completion. */
  ${({$reveal:e})=>e&&a`
      animation: ${Y} 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.6s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Zr=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`,Qr=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 24px auto 0;
  padding: 4px 12px;
  border-radius: 99px;
  background: ${({theme:e})=>q(e,`successSoft`)};
  border: 1px solid ${({theme:e})=>q(e,`successBorder`)};
  color: ${({theme:e})=>q(e,`success`)};
  ${J.sm}
  font-weight: 600;
`,$r=o.ul`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
`,ei=o.li`
  ${J.sm}
  font-style: italic;
  color: ${({theme:e})=>q(e,`bodyFg`)};
`,ti=o.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
`,X=o.li`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`success`)};

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 2px;
  }

  strong {
    font-weight: 700;
    color: ${({theme:e})=>q(e,`titleFg`)};
  }
`,ni=o.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 16px;
`,ri=o.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({theme:e})=>q(e,`border`)};
  background: ${({theme:e})=>q(e,`surface`)};
  margin-top: ${({$flush:e,$afterFeed:t})=>e?`0`:t?`16px`:`24px`};
  text-align: left;
`,ii=o.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  align-items: ${({$stretch:e})=>e?`stretch`:`start`};
  text-align: left;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,ai=o.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Z=o(Dt)`
  display: block;
`,oi=o.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: ${({theme:e})=>q(e,`surface`)};
  color: ${({theme:e})=>q(e,`titleFg`)};
  text-align: left;
`,si=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,ci=o.span`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: ${({theme:e})=>q(e,`logoFg`)};
  color: ${({theme:e})=>q(e,`onEmphasis`)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;
  }
`,li=o.span`
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`labelFg`)};
`,ui=o.span`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({theme:e,$accent:t})=>t||q(e,`emphasis`)};
  color: ${({theme:e})=>q(e,`onEmphasis`)};
  ${J.md}
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(47, 57, 65, 0.08);
  flex-shrink: 0;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }
`,di=o.span`
  margin-left: 4px;
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
  min-width: 0;
`,fi=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,pi=o.p`
  margin: 0;
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
`,mi=o.p`
  margin: 0;
  ${J.md}
  color: ${({theme:e})=>q(e,`titleFg`)};
`,hi=o.div`
  position: relative;
  height: ${({$modal:e})=>e?`140px`:`200px`};
  background: #eef2f4;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }
`,gi=o.div`
  position: absolute;
  left: 12px;
  bottom: 12px;
  z-index: 2;
  width: fit-content;
  max-width: calc(100% - 24px);
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(23, 26, 28, 0.78);
  color: ${({theme:e})=>q(e,`onEmphasis`)};
  ${J.sm}
  font-weight: 600;
`,_i=o.div`
  position: absolute;
  top: 16px;
  right: 16px;
  bottom: 16px;
  width: ${({$modal:e})=>e?`42%`:`38%`};
  min-width: 120px;
  max-width: 220px;
  z-index: 1;
  box-sizing: border-box;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${({theme:e})=>q(e,`border`)};
  background: ${({theme:e})=>q(e,`surface`)};
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
  opacity: ${({$show:e})=>+!!e};
  transform: translateY(${({$show:e})=>e?`0`:`10px`})
    scale(${({$show:e})=>e?1:.97});
  pointer-events: none;
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`,Q=o(Z)`
  border-radius: 4px;
  ${({$tint:e})=>e===`soft`?a`
          background: #eef2ff;
          animation: none;
        `:e===`accent`?a`
            background: #c7d2fe;
            animation: none;
          `:null}
`,vi=[{id:`agent`,loading:`Setting up answers for common questions`,title:`Reduced wait time for common questions`,sub:`Your AI agent is ready to answer common questions`,Icon:Jn},{id:`knowledge`,loading:`Building knowledge from your website`,title:`Support powered by your trusted knowledge`,subForHost:e=>`We created 3 articles based on ${e}`,Icon:Yn},{id:`tools`,loading:`Switching on AI-assisted tools to boost efficiency`,title:`First ticket customized for your business`,sub:`Sample conversation ready to explore`,Icon:Xn}],yi=o.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: ${({$flush:e})=>e?`0`:`24px 0 0`};
  text-align: left;
`,bi=o.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid ${({theme:e})=>q(e,`setupBorder`)};
  background: ${({theme:e})=>q(e,`surface`)};
  animation: ${Y} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xi=o.span`
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${({theme:e})=>q(e,`setupSoft`)};
  color: ${({theme:e})=>q(e,`titleFg`)};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 16px;
    height: 16px;
  }
`,Si=o.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,Ci=o.span`
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
`,wi=o.span`
  ${J.sm}
  font-weight: 400;
  color: ${({theme:e})=>q(e,`bodyFg`)};
`,Ti=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  min-height: 32px;
  padding: 0 16px;
  color: ${({theme:e})=>q(e,`setupMuted`)};
  animation: ${Y} 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ei=o.span`
  flex-shrink: 0;
  width: 32px;
  display: inline-flex;
  justify-content: center;
`,Di=o.span`
  ${J.md}
  font-weight: 400;
  color: ${({theme:e})=>q(e,`setupMuted`)};
`;function Oi({size:e=16,color:t=`foreground.primary`,label:n=`Loading`,decorative:r=!1}){return(0,L.jsx)(Ot,{size:`${e}px`,color:t,role:r?void 0:`status`,"aria-label":r?void 0:n,"aria-hidden":r?!0:void 0})}function ki({host:e,completedCount:t,loadingIndex:n,modal:r=!1,flush:i=!1}){let a=vi,o=a.slice(0,t),s=n==null?null:a[n];return(0,L.jsxs)(yi,{$modal:r,$flush:i,"aria-label":`What we’re setting up`,"aria-live":`polite`,children:[o.map(t=>{let n=t.Icon,i=t.subForHost?t.subForHost(e):t.sub;return(0,L.jsxs)(bi,{$modal:r,children:[(0,L.jsx)(xi,{$modal:r,"aria-hidden":`true`,children:(0,L.jsx)(n,{})}),(0,L.jsxs)(Si,{children:[(0,L.jsx)(Ci,{$modal:r,children:t.title}),(0,L.jsx)(wi,{$modal:r,children:i})]})]},t.id)}),s?(0,L.jsxs)(Ti,{children:[(0,L.jsx)(Ei,{children:(0,L.jsx)(Oi,{size:16,label:s.loading})}),(0,L.jsx)(Di,{$modal:r,children:s.loading})]},`loading-${s.id}`):null]})}var $={snapshot:2400,identity:4200,about:6e3,knowledge:{start:7200,artifacts:[9e3,10400,11800],done:12600},agent:{start:13200,artifacts:[16200,17400],done:18e3},ticket:{start:18600,artifacts:[],done:22200},review:23600},Ai=2**53-1;function ji(e,t=0){return e===`review`?1:e===`generating`?1/3+2/3*Math.min(1,Math.max(0,t/$.review)):1/3}var Mi=d`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`,Ni=o.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({$modal:e})=>e?`16px`:`24px`};
  border: 1px solid ${({theme:e})=>q(e,`border`)};
  border-radius: 12px;
  background: ${({theme:e})=>q(e,`surface`)};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({$flush:e})=>e?`0`:`24px`};
  overflow: hidden;
`,Pi=o.div`
  margin: -24px -24px 0;
  border-bottom: 1px solid ${({theme:e})=>q(e,`border`)};
  background: #f8f9f9;
`,Fi=o.div`
  position: relative;
  /* Sized so the profile column matches the personalization column. */
  height: 165px;
  overflow: hidden;
  background: #eef2f4;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${({$zoom:e})=>e||`center top`};
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.6s ease;
  }

  /* Scan band while the crawler reads the page. */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 40%;
    background: linear-gradient(
      180deg,
      rgba(91, 91, 214, 0) 0%,
      rgba(91, 91, 214, 0.14) 100%
    );
    border-bottom: 1px solid ${({theme:e})=>q(e,`setupBorder`)};
    opacity: ${({$scanning:e})=>+!!e};
    transition: opacity 0.4s ease;
    animation: ${Mi} 1.8s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`,Ii=o.span`
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  background: ${({theme:e})=>q(e,`surface`)};
  border: 1px solid ${({theme:e})=>q(e,`border`)};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.08);
  ${J.sm}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
  opacity: ${({$show:e})=>+!!e};
  transition: opacity 0.4s ease;
`,Li=o.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({$ready:e})=>+!!e};
    transition: opacity 0.45s ease;
  }
`,Ri=o(Z)`
  position: absolute;
  left: 0;
  ${({$fill:e})=>e?a`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `:a`
          top: 50%;
          transform: translateY(-50%);
        `}
`,zi=o(Li)`
  width: 64px;
  height: 64px;
  margin-top: -32px;
  border-radius: 16px;
  box-shadow: 0 0 0 3px ${({theme:e})=>q(e,`surface`)};
  background: ${({theme:e})=>q(e,`surface`)};
`,Bi=o.span`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({theme:e,$accent:t})=>t||q(e,`emphasis`)};
  color: ${({theme:e})=>q(e,`onEmphasis`)};
  box-shadow: 0 4px 12px rgba(10, 13, 14, 0.12);
  ${J.xxl}
  font-weight: 600;

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`,Vi=o.h2`
  margin: 16px 0 0;
  ${J.xxl}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
`,Hi=o.p`
  margin: 4px 0 0;
  ${J.md}
  color: ${({theme:e})=>q(e,`labelFg`)};
`,Ui=o.div`
  position: relative;
  margin-top: 16px;
`,Wi=o.p`
  margin: 0;
  ${J.md}
  color: ${({theme:e})=>q(e,`titleFg`)};
  /* Text stays in the layout while loading so the card doesn't grow. */
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
`,Gi=o.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ki=o.p`
  margin: 12px 0 0;
  ${J.sm}
  font-style: italic;
  color: ${({theme:e})=>q(e,`labelFg`)};
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};
`;function qi({profile:e,logoSrc:t,brandTheme:n,crawlSrc:r,t:i=Ai,snapshot:a=!0}){let o=[e.host,e.industry].filter(Boolean).join(` · `),s=e.host||`your website`,c=i>=$.snapshot,l=i>=$.identity,u=i>=$.about,d=c?u?null:`Reading your public pages`:`Opening ${s}`,f=(0,L.jsx)(Bi,{$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,L.jsx)(`img`,{src:t,alt:``}):e.logoInitial});return(0,L.jsxs)(L.Fragment,{children:[a?(0,L.jsx)(Pi,{children:(0,L.jsxs)(Fi,{$ready:c,$scanning:c&&!u,$zoom:n?.coverZoom||`center top`,children:[!c||!r?(0,L.jsx)(Z,{style:{position:`absolute`,inset:0,height:`auto`,borderRadius:0}}):null,r?(0,L.jsx)(`img`,{src:r,alt:`${s} homepage`}):null,(0,L.jsx)(Ii,{$show:!!d,"aria-live":`polite`,children:d?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Oi,{size:12,decorative:!0}),d]}):null})]})}):null,a?(0,L.jsxs)(zi,{$ready:l,children:[f,l?null:(0,L.jsx)(Ri,{"data-bone":!0,$fill:!0,"aria-hidden":`true`})]}):f,(0,L.jsxs)(Li,{$ready:l,children:[(0,L.jsx)(Vi,{children:e.brand}),l?null:(0,L.jsx)(Ri,{"data-bone":!0,"aria-hidden":`true`,style:{height:16,width:`48%`,marginTop:8}})]}),o?(0,L.jsxs)(Li,{$ready:l,children:[(0,L.jsx)(Hi,{children:o}),l?null:(0,L.jsx)(Ri,{"data-bone":!0,"aria-hidden":`true`,style:{height:10,width:`70%`,marginTop:2}})]}):null,(0,L.jsxs)(Ui,{children:[(0,L.jsx)(Wi,{$hidden:!u,children:e.description}),u?null:(0,L.jsxs)(Gi,{"aria-hidden":`true`,children:[(0,L.jsx)(Z,{style:{height:10,width:`100%`}}),(0,L.jsx)(Z,{style:{height:10,width:`96%`}}),(0,L.jsx)(Z,{style:{height:10,width:`90%`}}),(0,L.jsx)(Z,{style:{height:10,width:`58%`}})]})]}),(0,L.jsx)(Ki,{$hidden:!u,children:`AI-generated content from website.`})]})}var Ji=d`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  35% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 4px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 8px transparent; }
`,Yi=d`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`,Xi=d`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,Zi=o.div`
  --ack: ${({theme:e})=>q(e,`successBorder`)};
  box-sizing: border-box;
  margin-top: ${({$standalone:e})=>e?`0`:`24px`};
  padding: 16px;
  border-radius: 12px;
  background: ${({theme:e,$standalone:t})=>t?q(e,`surface`):q(e,`recessed`)};
  border: 1px solid ${({theme:e,$standalone:t})=>t?q(e,`border`):`transparent`};
  box-shadow: ${({$standalone:e})=>e?`0 8px 24px rgba(10, 13, 14, 0.06)`:`none`};
  text-align: left;
  ${({$complete:e})=>e&&a`
      animation: ${Ji} 1.4s ease-out 0.2s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qi=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: ${({theme:e})=>q(e,`titleFg`)};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({theme:e,$complete:t})=>q(e,t?`success`:`setup`)};
  }
`,$i=o.span`
  display: contents;

  > * {
    animation: ${Xi} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`,ea=o.span`
  display: inline-flex;
  animation: ${Yi} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ta=o.h3`
  margin: 0;
  flex: 1;
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
`,na=o.span`
  ${J.sm}
  color: ${({theme:e})=>q(e,`labelFg`)};
  font-variant-numeric: tabular-nums;
`,ra=o.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,ia=o.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 12px;
  align-items: start;
  padding: ${({theme:e})=>`${e.space.base*4}px`};
  border-radius: ${({theme:e})=>e.borderRadii.md};
  background: ${({theme:e,$standalone:t})=>t?q(e,`recessed`):q(e,`surface`)};
  opacity: ${({$state:e})=>e===`pending`?.55:1};
  transition: opacity 0.4s ease;
`,aa=o.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,oa=o.span`
  ${J.md}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
  /* One line in every state, so rows never change height mid-sequence. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,sa=o.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>q(e,`success`)};

  svg {
    width: 20px;
    height: 20px;
  }
`,ca=o.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({theme:e})=>q(e,`border`)};
`,la=o.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme:e})=>e.space.xs};
  margin: ${({theme:e})=>e.space.sm} 0 0;
  padding: 0;
  list-style: none;
`,ua=o.li`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  padding: ${({$block:e})=>e?`8px 12px`:`4px 8px`};
  border-radius: ${({$block:e})=>e?`8px`:`99px`};
  ${({$block:e})=>e&&a`
      width: 100%;
    `}
  border: 1px solid ${({theme:e,$pending:t})=>t?`transparent`:q(e,`border`)};
  background: ${({theme:e,$pending:t})=>t?`transparent`:q(e,`surface`)};
  ${J.sm}
  color: ${({theme:e})=>q(e,`titleFg`)};
  animation: ${({$pending:e})=>e?`none`:Y} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({$delay:e=0})=>`${e}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,da=o.span`
  display: flex;
  flex-direction: ${({$block:e})=>e?`column`:`row`};
  gap: ${({$block:e})=>e?`2px`:`0`};
  visibility: ${({$hidden:e})=>e?`hidden`:`visible`};

  strong {
    font-weight: 600;
  }
`,fa=o(Z)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`,pa=o.span`
  color: ${({theme:e})=>q(e,`labelFg`)};
`;function ma(e){let t=e.brand||`your business`,n=e.host||`your website`,r=e.agentName||`Your AI agent`,i=(e.articles||[]).map(e=>e.title);return[{id:`knowledge`,Icon:Yn,title:`Knowledge base`,waiting:`Starts after we read ${n}`,loading:`Drafting articles from ${n}\u2026`,done:`${i.length} articles drafted from ${n}`,artifacts:i.map(e=>({text:e}))},{id:`agent`,Icon:Jn,title:`AI agent`,waiting:`Learns from your knowledge base`,loading:`Training ${r}\u2026`,done:`${r} can answer:`,artifacts:(e.suggestedQuestions||[]).map(e=>({text:e}))},{id:`ticket`,Icon:Xn,title:`First ticket`,waiting:`Uses what your agent knows about ${t}`,loading:`Writing a sample ${t} ticket\u2026`,done:`A sample ticket from a ${t} customer`,artifacts:e.ticketSubject?[{text:e.ticketSubject,meta:(e.ticketFrom||``).replace(/^From\s+/i,``),block:!0}]:[]}]}function ha(e,t,n){let r=$[e];if(n>=r.done)return{state:`done`,revealed:t};if(n<r.start)return{state:`pending`,revealed:0};let i=r.artifacts.filter(e=>n>=e).length;return{state:`loading`,revealed:Math.min(i,t)}}function ga({profile:e,t=Ai,standalone:n=!1,complete:r=!1}){let i=ma(e).map(e=>({...e,...ha(e.id,e.artifacts.length,t)})),a=i.filter(e=>e.state===`done`).length;return(0,L.jsxs)(Zi,{$standalone:n,$complete:r,children:[(0,L.jsxs)(Qi,{$complete:r,children:[r?(0,L.jsxs)($i,{children:[(0,L.jsx)(Qn,{"aria-hidden":`true`}),(0,L.jsx)(ta,{children:`Your trial is ready`})]},`ready`):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Zn,{"aria-hidden":`true`}),(0,L.jsx)(ta,{children:e.brand?`Personalizing trial for ${e.brand}`:`Personalizing your trial`})]}),(0,L.jsxs)(na,{"aria-live":`polite`,children:[a,` of `,i.length]})]}),(0,L.jsx)(ra,{children:i.map(e=>{let{state:t,revealed:r}=e;return(0,L.jsxs)(ia,{$state:t,$standalone:n,children:[(0,L.jsx)(sa,{children:t===`done`?(0,L.jsx)(ea,{children:(0,L.jsx)(Qn,{"aria-label":`Done`})}):t===`loading`?(0,L.jsx)(Oi,{size:16,label:e.loading}):(0,L.jsx)(ca,{"aria-hidden":`true`})}),(0,L.jsxs)(aa,{children:[(0,L.jsx)(oa,{children:t===`done`?e.done:t===`loading`?e.loading:e.waiting}),e.artifacts.length?(0,L.jsx)(la,{children:e.artifacts.map((e,t)=>{let n=t<r;return(0,L.jsxs)(ua,{$block:e.block,$pending:!n,title:n?e.text:void 0,"aria-hidden":!n||void 0,children:[(0,L.jsxs)(da,{$block:e.block,$hidden:!n,children:[e.block?(0,L.jsx)(`strong`,{children:e.text}):e.text,e.meta?(0,L.jsx)(pa,{children:e.block?e.meta:(0,L.jsxs)(L.Fragment,{children:[` · `,e.meta]})}):null]}),n?null:(0,L.jsx)(fa,{"aria-hidden":`true`})]},e.text)})}):null]})]},e.id)})})]})}function _a(e){return String(e).trim().replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]}function va({firstName:e,id:t}){let n=(e?`Welcome to your trial, ${e}`:`Welcome to your trial`).split(` `);return(0,L.jsx)(zr,{id:t,children:n.map((e,t)=>(0,L.jsxs)(Br,{$delay:t*40,children:[e,t<n.length-1?`\xA0`:``]},`${e}-${t}`))})}function ya({profile:e,logoSrc:t,brandTheme:n,modal:r=!1}){return(0,L.jsxs)(si,{$modal:r,children:[(0,L.jsx)(ci,{$modal:r,"aria-hidden":`true`,children:(0,L.jsx)(qn,{})}),(0,L.jsx)(li,{$modal:r,"aria-hidden":`true`,children:`×`}),(0,L.jsx)(ui,{$modal:r,$accent:n?.accent,$logoScale:n?.logoScale??1,"aria-hidden":`true`,children:t?(0,L.jsx)(`img`,{src:t,alt:``}):e.logoInitial}),(0,L.jsx)(di,{$modal:r,children:e.brand})]})}function ba({profile:e,description:t,factsReady:n,showCrawl:r,showCrawlSkeleton:i,crawlSrc:a,crawlCaption:o,logoSrc:s,brandTheme:c,modal:l=!1}){return r?(0,L.jsxs)(hi,{$modal:l,children:[a?(0,L.jsx)(`img`,{src:a,alt:``}):(0,L.jsx)(Z,{style:{height:`100%`}}),(0,L.jsxs)(_i,{$modal:l,$show:i,"aria-hidden":`true`,children:[(0,L.jsx)(Q,{style:{height:10,width:`55%`}}),(0,L.jsx)(Q,{style:{height:8,width:`78%`}}),(0,L.jsx)(Q,{style:{height:8,width:`68%`}}),(0,L.jsx)(Q,{$tint:`soft`,style:{height:l?44:56,width:`100%`,marginTop:4}}),(0,L.jsx)(Q,{$tint:`accent`,style:{height:8,width:`42%`}}),(0,L.jsx)(Q,{style:{height:8,width:`34%`}})]}),(0,L.jsx)(gi,{children:o})]}):n?(0,L.jsxs)(oi,{$modal:l,children:[(0,L.jsx)(ya,{profile:e,logoSrc:s,brandTheme:c,modal:l}),(0,L.jsxs)(fi,{children:[(0,L.jsx)(pi,{children:`Business description`}),(0,L.jsx)(mi,{children:t})]})]}):(0,L.jsxs)(oi,{$modal:l,children:[(0,L.jsx)(ya,{profile:e,logoSrc:s,brandTheme:c,modal:l}),(0,L.jsxs)(`div`,{"aria-hidden":`true`,style:{display:`flex`,flexDirection:`column`,gap:8},children:[(0,L.jsx)(Z,{style:{height:10,width:`100%`}}),(0,L.jsx)(Z,{style:{height:10,width:`92%`}}),(0,L.jsx)(Z,{style:{height:10,width:`78%`}}),(0,L.jsx)(Z,{style:{height:10,width:`64%`}})]})]})}function xa({onComplete:e,onSkip:t,presentation:n=`fullscreen`,flow:r=`default`,suggestedWebsiteUrl:i}){let a=r===`retail`,o=typeof window<`u`?yr(window.location.search)?.onboarding:null,s=!!o,c=i===void 0?a?or:Sr:i,l=n===`modal`,u=!!(c&&_a(c)),[d,f]=(0,O.useState)(o?.step||`welcome`),[p,m]=(0,O.useState)(!!o?.showSubline),[h,g]=(0,O.useState)(!!o?.showWebsite),[_,v]=(0,O.useState)(u?_a(c):Sr),[y,b]=(0,O.useState)(null),[x,S]=(0,O.useState)(0),[C,w]=(0,O.useState)(typeof o?.laborIndex==`number`?o.laborIndex:-1),[T,ee]=(0,O.useState)(o?.laborStatuses||[`hidden`,`hidden`,`hidden`,`hidden`]),[te,E]=(0,O.useState)(!!o?.sitePreviewReady),[D,ne]=(0,O.useState)(!!o?.showCrawlSkeleton),[re,k]=(0,O.useState)(typeof o?.buildMs==`number`?o.buildMs:0),[A,ie]=(0,O.useState)(!1),ae=(0,O.useRef)(!!o?.showWebsite),j=(0,O.useMemo)(()=>{let e=_a(_);if(e){let t=_r(e);return a?{...t,isRetail:!0,industry:`Retail`}:t}return{..._r(`example.com`),brand:``,userName:`there`,host:``,isRetail:a}},[_,a]),[M,oe]=(0,O.useState)(j.description),N=(0,O.useMemo)(()=>y?fr:j.setupBeats,[y,j.setupBeats]),se=N.map(e=>e.short).join(`|`),ce=T.length>0&&T.every(e=>e===`done`),le=d===`review`||ce,ue=d===`generating`&&te,de=j.userName===`there`?null:j.userName;(0,O.useEffect)(()=>{if(s)return;if(d!==`generating`){E(!1),ne(!1);return}let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;E(!1),ne(!1);let t=window.setTimeout(()=>E(!0),e?200:2800),n=window.setTimeout(()=>ne(!0),e?320:4200);return()=>{window.clearTimeout(t),window.clearTimeout(n)}},[d,se,s]);let P=j.brandTheme,fe=P?.useAssets?P.cover:null,pe=P?.useAssets?P.logo:null;(0,O.useEffect)(()=>{if(s||d!==`welcome`)return;if(ae.current){m(!1),g(!0);return}let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=e?120:1400,n=e?280:2800,r=[window.setTimeout(()=>m(!0),t),window.setTimeout(()=>{ae.current=!0,m(!1),g(!0)},n)];return()=>r.forEach(e=>window.clearTimeout(e))},[d,s]),(0,O.useEffect)(()=>{d===`review`&&oe(j.description)},[j.description,d]),(0,O.useEffect)(()=>{if(s||A||d!==`generating`||y)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){k(Ai);let e=window.setTimeout(()=>f(`review`),600);return()=>window.clearTimeout(e)}let e=performance.now();k(0);let t=window.setInterval(()=>{let n=performance.now()-e;k(n),n>=$.review&&(window.clearInterval(t),f(`review`))},100);return()=>window.clearInterval(t)},[d,y,s,A]),(0,O.useEffect)(()=>{if(s||A||d!==`generating`||!y)return;let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=e?120:xr,n=e?180:500,r=e?.12:1;ee(N.map(()=>`hidden`)),w(-1),S(0);let i=[],a=n;return N.forEach((e,n)=>{let o=Math.max(400,Math.round((e.ms||4e3)*r)),s=a;i.push(window.setTimeout(()=>{w(n),ee(e=>{let t=[...e];return t[n]=`loading`,t})},s)),e.nestSkills&&pr.forEach((e,t)=>{i.push(window.setTimeout(()=>{S(e=>Math.max(e,t+1))},s+Math.round((t+1)/(pr.length+1)*o)))}),i.push(window.setTimeout(()=>{ee(e=>{let t=[...e];return t[n]=`done`,t})},s+o)),a=s+o+t}),i.push(window.setTimeout(()=>f(`review`),a+(e?200:600))),()=>i.forEach(e=>window.clearTimeout(e))},[d,se,N,s,y,A]);let me=()=>{ie(!1),k(0),f(`generating`)},he=()=>{if(d===`review`){ie(!0),k(Ai),f(`generating`);return}if(d===`generating`){ie(!1),k(0),f(y?`industry-confirm`:`welcome`);return}(d===`detecting`||d===`industry-confirm`)&&f(`welcome`)},ge=()=>{let e=_a(_);if(!e)return;v(e);let t=_r(e);if(a||t.isRetail){f(`detecting`);return}me()};(0,O.useEffect)(()=>{if(d!==`detecting`)return;let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=window.setTimeout(()=>f(`industry-confirm`),e?200:Cr);return()=>window.clearTimeout(t)},[d]);let _e=()=>{b(!0),me()},ve=()=>{b(!1),me()},ye=()=>{e?.({...j,description:M,retailAccepted:y,flow:a||y?`retail`:`default`})},be=C>=0?N[C]:{activity:`Opening your website`,detail:`Web crawler is starting`,done:`Start`},xe=d===`welcome`,Se=d===`detecting`||d===`industry-confirm`,Ce=y&&(be?.nestSkills||x>0),we=d===`review`||ce?vi.length:C<0?0:T[C]===`done`?Math.min(C+1,vi.length):Math.min(C,vi.length),Te=d===`generating`&&we<vi.length?we:null,F=!y&&(d===`generating`||d===`review`),Ee=d===`review`?Ai:re,De=Math.round(ji(d,re)*100),Oe=d===`detecting`||d===`industry-confirm`?`Industry`:d===`generating`?`Customizing`:d===`review`?`Review`:`Website`,ke=l?`v11-1-site`:`v11-site`,Ae=(0,L.jsxs)(kr,{$modal:l,$anchorTop:F&&!l,role:l?`dialog`:void 0,"aria-modal":l?!0:void 0,"aria-labelledby":l?`v11-onboarding-title`:void 0,children:[(0,L.jsx)(Ar,{$modal:l,"aria-hidden":`true`}),(0,L.jsx)(Nr,{value:De,size:`small`,"aria-label":`Setup progress`,"aria-valuetext":`${Oe}, ${De}%`}),d===`welcome`?null:(0,L.jsx)(Pr,{$modal:l,onClick:he,"aria-label":`Back`,size:`small`,children:(0,L.jsx)($n,{})}),xe?null:(0,L.jsxs)(jr,{$modal:l,children:[(0,L.jsx)(qn,{"aria-hidden":`true`}),(0,L.jsx)(Mr,{children:`Zendesk`})]}),(0,L.jsxs)(Fr,{$welcome:xe||Se,$modal:l,$wide:!l&&(d===`review`||d===`generating`&&!y),children:[d===`welcome`&&(0,L.jsx)(Ir,{$modal:l,children:(0,L.jsxs)(Lr,{$modal:l,children:[(0,L.jsxs)(jr,{$modal:l,children:[(0,L.jsx)(qn,{"aria-hidden":`true`}),(0,L.jsx)(Mr,{children:`Zendesk`})]}),(0,L.jsxs)(Rr,{children:[(0,L.jsx)(va,{id:`v11-onboarding-title`,firstName:de}),(0,L.jsx)(Ur,{$modal:l,$show:h,children:`Just add your website and we’ll customize your Trial with an Agent, knowledge, and tickets that are personal to your business.`})]}),p&&!h&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Vr,{children:u&&j.brand?`We\u2019ll customize your trial for ${j.brand}.`:`We’ll customize your trial with an agent and knowledge.`}),(0,L.jsx)(Hr,{"aria-hidden":`true`,children:(0,L.jsx)(Ot,{size:`22px`})})]}),(0,L.jsxs)(Wr,{$modal:l,$show:h,children:[(0,L.jsxs)(W,{children:[(0,L.jsx)(W.Label,{hidden:!0,htmlFor:ke,children:`Website`}),(0,L.jsx)(tt,{id:ke,value:_,onChange:e=>v(e.target.value),placeholder:`www.example.com`,autoFocus:h,onKeyDown:e=>{e.key===`Enter`&&_a(_)&&ge()}}),u?(0,L.jsx)(W.Hint,{children:`This site came from your account details, but you can edit if needed.`}):null]}),(0,L.jsxs)(Gr,{$modal:l,children:[(0,L.jsx)(Xr,{$modal:l,children:(0,L.jsx)(R,{isPrimary:!0,isStretched:!0,disabled:!_a(_),onClick:ge,children:`Continue`})}),t?(0,L.jsx)(Kr,{isLink:!0,onClick:t,children:`Or set up manually.`}):null]})]})]})}),d===`detecting`&&(0,L.jsxs)(qr,{$modal:l,children:[(0,L.jsxs)(Jr,{id:`v11-onboarding-title`,$modal:l,children:[`Reading `,j.host||`your website`]}),(0,L.jsx)(Yr,{$modal:l,children:`Matching industry signals from your public pages…`}),(0,L.jsxs)(Qr,{children:[(0,L.jsx)(Oi,{size:13,color:`foreground.success`,decorative:!0}),`Detecting industry`]})]}),d===`industry-confirm`&&(0,L.jsxs)(qr,{$modal:l,children:[(0,L.jsx)(Jr,{id:`v11-onboarding-title`,$modal:l,children:`Based on your website, your business is in retail. Does this look right?`}),(0,L.jsx)(Yr,{$modal:l,children:`We’ll set you up with best-practice workflows for businesses in your industry.`}),(0,L.jsxs)(Zr,{$modal:l,children:[(0,L.jsx)(R,{isLink:!0,onClick:ve,children:`No, skip retail setup`}),(0,L.jsx)(R,{isPrimary:!0,onClick:_e,children:`Yes, that’s correct`})]})]}),(d===`generating`||d===`review`)&&(0,L.jsxs)(qr,{$modal:l,children:[(0,L.jsx)(Jr,{id:`v11-onboarding-title`,$modal:l,children:d===`generating`?`Customizing your trial`:`Here’s what we know about you`}),d===`review`||F&&!l?(0,L.jsx)(Yr,{$modal:l,$reserve:d!==`review`,"aria-hidden":d!==`review`||void 0,children:y?`We’ll use it next for retail skills, knowledge, and your AI agent.`:`We’ll use it next for knowledge, tickets, and your AI agent.`}):null,F&&!l?(0,L.jsxs)(ii,{$stretch:!0,children:[(0,L.jsx)(Ni,{$modal:l,$flush:!0,children:(0,L.jsx)(qi,{profile:{...j,description:M},logoSrc:pe,brandTheme:P,crawlSrc:fe,t:Ee})}),(0,L.jsx)(ga,{profile:j,t:Ee,standalone:!0,complete:d===`review`})]}):d===`review`&&!l?(0,L.jsxs)(ii,{children:[(0,L.jsx)(Ni,{$modal:l,$flush:!0,children:(0,L.jsx)(qi,{profile:{...j,description:M},logoSrc:pe,brandTheme:P,crawlSrc:fe})}),(0,L.jsx)(ai,{children:y?(0,L.jsxs)(ti,{"aria-label":`Retail setup complete`,children:[(0,L.jsxs)(X,{children:[(0,L.jsx)(K,{"aria-hidden":`true`}),`Setting up support channels for your customers`]}),(0,L.jsxs)(X,{children:[(0,L.jsx)(K,{"aria-hidden":`true`}),`Creating views and ticket fields related to your business`]}),(0,L.jsxs)(X,{children:[(0,L.jsx)(K,{"aria-hidden":`true`}),(0,L.jsxs)(`span`,{children:[`Creating starter `,(0,L.jsx)(`strong`,{children:`retail`}),` skills to automate 35% of your contacts`]})]})]}):null})]}):F?(0,L.jsxs)(Ni,{$modal:l,children:[(0,L.jsx)(qi,{profile:{...j,description:M},logoSrc:pe,brandTheme:P,t:Ee,snapshot:!1}),(0,L.jsx)(ga,{profile:j,t:Ee,complete:d===`review`})]}):(0,L.jsxs)(L.Fragment,{children:[F?(0,L.jsx)(ki,{host:j.host,completedCount:we,loadingIndex:Te,modal:l}):null,(0,L.jsx)(ri,{$modal:l,$afterFeed:F,children:(0,L.jsx)(ba,{profile:j,description:M,factsReady:le&&!ue,showCrawl:ue,showCrawlSkeleton:D,crawlSrc:fe,crawlCaption:D?`Reading your public pages`:`Opening ${j.host||`your website`}`,logoSrc:pe,brandTheme:P,modal:l})}),Ce&&x>0||d===`review`&&y?(0,L.jsx)(ni,{$modal:l,children:d===`generating`?(0,L.jsx)($r,{"aria-label":`Retail skills`,children:pr.slice(0,x).map(e=>(0,L.jsx)(ei,{children:e},e))}):(0,L.jsxs)(ti,{"aria-label":`Retail setup complete`,children:[(0,L.jsxs)(X,{children:[(0,L.jsx)(K,{"aria-hidden":`true`}),`Setting up support channels for your customers`]}),(0,L.jsxs)(X,{children:[(0,L.jsx)(K,{"aria-hidden":`true`}),`Creating views and ticket fields related to your business`]}),(0,L.jsxs)(X,{children:[(0,L.jsx)(K,{"aria-hidden":`true`}),(0,L.jsxs)(`span`,{children:[`Creating starter `,(0,L.jsx)(`strong`,{children:`retail`}),` skills to automate 35% of your contacts`]})]})]})}):null]}),d===`review`?(0,L.jsx)(Xr,{$modal:l,$reveal:!0,style:{width:`min(100%, 448px)`,margin:`24px auto 0`},children:(0,L.jsx)(R,{isPrimary:!0,isStretched:!0,onClick:ye,children:`Test your AI agent`})}):null]})]},d===`generating`||d===`review`?`build`:d)]});return l?(0,Ne.createPortal)((0,L.jsx)(Or,{children:Ae}),document.body):Ae}var Sa=d`
  from {
    opacity: 0;
    transform: translateX(12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ca=o(G)`
  && {
    display: flex;
    flex-direction: column;
    width: min(544px, calc(100vw - 32px));
    height: 626px;
    max-height: calc(100vh - 48px);
    overflow: hidden;
    border-radius: ${({theme:e})=>e.borderRadii.lg};
  }
`,wa=o(G.Header)`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    flex-shrink: 0;
    padding: 24px 56px 16px 24px;
    border-bottom: none;
    font-weight: inherit;
    background-color: ${({$accentSoft:e,theme:t})=>e||q(t,`surface`)};
  }
`,Ta=o.h2`
  margin: 0;
  ${J.xxl}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`titleFg`)};
`,Ea=o.p`
  margin: 0;
  ${J.md}
  color: ${({theme:e})=>q(e,`bodyFg`)};
`,Da=o(G.Body)`
  && {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    height: auto;
    padding: 0;
    overflow: hidden;
  }
`,Oa=o.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  padding: 16px 24px;
  background: ${({theme:e})=>q(e,`chatBg`)};
  overflow-y: auto;
`,ka=o.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
`,Aa=o.div`
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: ${({$logo:e})=>e?`50%`:`8px`};
  background: ${({theme:e,$logo:t,$accent:n})=>t?n||q(e,`emphasis`):q(e,`agentBg`)};
  overflow: ${({$logo:e})=>e?`hidden`:`visible`};

  img {
    width: ${({$logoScale:e=1})=>`${e*100}%`};
    height: ${({$logoScale:e=1})=>`${e*100}%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }

  ${({$logo:e})=>e?``:`
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${({theme:e})=>q(e,`onEmphasis`)};
    transform: translateY(-50%);
  }

  &::before {
    left: 9px;
  }

  &::after {
    right: 9px;
  }
`}
`,ja=o.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ma=o.span`
  ${J.sm}
  font-weight: 600;
  color: ${({theme:e})=>q(e,`bodyFg`)};
`,Na=o.div`
  padding: 8px 12px;
  border-radius: 12px;
  background: ${({theme:e})=>q(e,`onEmphasis`)};
  ${J.md}
  color: ${({theme:e})=>q(e,`titleFg`)};
`,Pa=o.div`
  flex: 1;
`,Fa=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`,Ia=o(R)`
  && {
    max-width: 100%;
    height: auto;
    padding: 8px 12px;
    font-style: italic;
    font-weight: ${({theme:e})=>e.fontWeights.regular};
    opacity: 0;
    animation: ${Sa} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: ${({$delay:e})=>`${e}ms`};
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      opacity: 1;
      animation: none;
    }
  }
`,La=o(tt)`
  && {
    border-radius: ${({theme:e})=>e.borderRadii.full};
  }
`,Ra=o(G.Footer)`
  && {
    justify-content: space-between;
    flex-shrink: 0;
    margin-top: 0;
    padding: 16px 24px;
    border-top: ${({theme:e})=>`${e.borders.sm} ${q(e,`border`)}`};
  }
`,za=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Ba=o.div`
  flex: 1;
  min-width: 0;
`,Va=o(R)`
  ${({$accent:e})=>e&&a`
      &&,
      &&:hover,
      &&:active,
      &&:focus-visible {
        background-color: ${e};
        border-color: ${e};
        color: ${({theme:e})=>q(e,`onEmphasis`)};
      }

      &&:hover,
      &&:active {
        filter: brightness(0.92);
      }
    `}
`;function Ha({profile:e,onClose:t,onDone:n}){let[r,i]=(0,O.useState)(!1),a=(0,O.useRef)(null),o=e?.suggestedQuestions||[],s=e?.agentName||`AI agent`,c=e?.agentGreeting||`Hi there. Got a question? I’m here to help.`,l=e?.brandTheme,u=!!(l?.useAssets&&l?.logo),d=l?.logo,f=l?.logoScale??1,p=l?.accent;return(0,O.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,t=window.setTimeout(()=>a.current?.focus(),e?40:420),n=window.setTimeout(()=>i(!0),e?80:2200);return()=>{window.clearTimeout(t),window.clearTimeout(n)}},[]),(0,L.jsxs)(Ca,{isCentered:!0,onClose:t,"aria-labelledby":`v11-agent-modal-title`,backdropProps:{style:{backgroundColor:`rgba(23, 26, 28, 0.45)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`}},children:[(0,L.jsxs)(wa,{$accentSoft:l?.accentSoft,children:[(0,L.jsx)(Ta,{id:`v11-agent-modal-title`,children:e?.brand?`${e.brand} Assistant`:`Ask your AI agent questions`}),(0,L.jsx)(Ea,{children:`We gave it starting info from your website. Ask it a question!`})]}),(0,L.jsx)(Da,{children:(0,L.jsxs)(Oa,{children:[(0,L.jsxs)(ka,{children:[(0,L.jsx)(Aa,{$logo:u,$accent:p,$logoScale:f,"aria-hidden":`true`,children:u?(0,L.jsx)(`img`,{src:d,alt:``}):null}),(0,L.jsxs)(ja,{children:[(0,L.jsx)(Ma,{children:s}),(0,L.jsx)(Na,{children:c})]})]}),(0,L.jsx)(Pa,{"aria-hidden":`true`}),r?(0,L.jsx)(Fa,{children:o.map((e,t)=>(0,L.jsx)(Ia,{isPill:!0,size:`small`,$delay:t*160,children:e},e))}):null,(0,L.jsxs)(za,{children:[(0,L.jsx)(Ba,{children:(0,L.jsx)(La,{ref:a,placeholder:`Ask AI agent a question`,"aria-label":`Ask AI agent a question`})}),(0,L.jsx)(Va,{isPrimary:!0,$accent:p,children:`Send`})]})]})}),(0,L.jsxs)(Ra,{children:[(0,L.jsx)(G.FooterItem,{children:(0,L.jsx)(R,{isLink:!0,children:`Customize tone and voice`})}),(0,L.jsx)(G.FooterItem,{children:(0,L.jsx)(R,{isPill:!0,onClick:n||t,children:`I’m done for now`})})]}),(0,L.jsx)(G.Close,{"aria-label":`Close`})]})}var Ua=d`
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Wa=d`
  0%, 100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.28); }
  50% { box-shadow: 0 8px 28px rgba(10, 13, 14, 0.4); }
`,Ga=o.button`
  position: fixed;
  z-index: 1090;
  right: 24px;
  bottom: 24px;
  width: 60px;
  height: 60px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  appearance: none;
  animation: ${Ua} 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 520px) {
    right: 16px;
    bottom: max(16px, env(safe-area-inset-bottom));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.45);
    outline-offset: 4px;
    border-radius: 50%;
  }
`,Ka=o.span`
  position: absolute;
  left: 2px;
  top: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
`,qa=o.span`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #0f1110;
  display: grid;
  place-items: center;
  animation: ${Wa} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Ja(){return(0,L.jsx)(`svg`,{width:`22`,height:`18`,viewBox:`0 0 22 18`,fill:`none`,"aria-hidden":`true`,children:(0,L.jsx)(`path`,{d:`M2.5 2.75C2.5 1.78 3.28 1 4.25 1h13.5c.97 0 1.75.78 1.75 1.75v8c0 .97-.78 1.75-1.75 1.75H9.1L5.2 16.2a.6.6 0 0 1-.95-.48v-2.22H4.25C3.28 13.5 2.5 12.72 2.5 11.75v-9Z`,fill:`#ffffff`})})}function Ya({onClick:e,hidden:t=!1}){return t?null:(0,Ne.createPortal)((0,L.jsxs)(Ga,{type:`button`,onClick:e,"aria-label":`Open AI agent chat`,title:`Open AI agent`,children:[(0,L.jsx)(Ka,{"aria-hidden":`true`}),(0,L.jsx)(qa,{"aria-hidden":`true`,children:(0,L.jsx)(Ja,{})})]}),document.body)}export{_r as a,z as c,yr as i,I as l,Ha as n,U as o,xa as r,V as s,Ya as t};