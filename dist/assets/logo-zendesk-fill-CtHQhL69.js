import{a as e,d as t,i as n,l as r,t as i}from"./jsx-runtime-DnFORT_7.js";import{l as a,n as o,o as s,p as c}from"./StyledBaseIcon-q87OpsiM.js";import{n as l}from"./focusStyles-CdPTuGiU.js";import{t as u}from"./getLineHeight-Kvc0vuDK.js";import{t as d}from"./useText-5uWJ4j8B.js";import{r as f,t as p}from"./index.esm-DbffOhsa.js";import{t as m}from"./createSizedIcon-BqDzfzL5.js";import{i as h,n as g,r as _,t as v}from"./StyledHint-DNWY7aaR.js";var y=t(r()),b=i(),x=(0,y.forwardRef)((e,t)=>(0,b.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,b.jsx)(`path`,{fill:`currentColor`,d:`M14.827 5.244a.834.834 0 0 1 1.179 1.179l-7.917 7.916a.833.833 0 0 1-1.178 0l-2.917-2.916a.834.834 0 0 1 1.179-1.179L7.5 12.571z`})})),S=(0,y.createContext)(void 0),C=()=>(0,y.useContext)(S),w=(0,y.createContext)(void 0),T=()=>(0,y.useContext)(w),E=`forms.radio_label`,D=e=>{let t=e.theme.space.base*4,r=t+e.theme.space.base*2,i=e.theme.space.base*5;return n`
    padding-${e.theme.rtl?`right`:`left`}: ${r}px;

    &[hidden] {
      padding-${e.theme.rtl?`right`:`left`}: ${t}px;
      height: ${i}px;
      line-height: ${i}px;
    }
  `},O=e(h).attrs({"data-garden-id":E,$isRadio:!0})`
  display: inline-block; /* [1] */
  position: relative;
  cursor: pointer;

  ${e=>D(e)};

  ${c};
`,k=e.input.attrs({"data-garden-id":`forms.radio`,type:`radio`})`
  /* hide <input> but retain accessiblity */
  position: absolute;
  opacity: 0;
  margin: 0;

  & ~ ${O}::before {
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

  & ~ ${O} > svg {
    position: absolute;
  }

  ${({theme:e,$isCompact:t})=>{let r=`${e.space.base*5}px`,i=`${e.space.base*4}px`,o=a(`(${r} - ${i}) / 2`),s=e.iconSizes.sm,c=a(`(${i} - ${s}) / 2`),l=a(`${c} + ${o}`),u=`${e.space.base*(t?1:2)}px`;return n`
    top: ${o};
    width: ${i};
    height: ${i};

    & ~ ${O}::before {
      top: ${o};
      border: ${e.borders.sm};
      background-size: ${e.iconSizes.sm};
      width: ${i};
      height: ${i};
      box-sizing: border-box;
    }

    & ~ ${O} > svg {
      top: ${l};
      ${e.rtl?`right`:`left`}: ${c};
      width: ${s};
      height: ${s};
    }

    && ~ ${O} ~ ${g} {
      margin-top: ${u};
    }
  `}};

  &:focus ~ ${O}::before {
    outline: none;
  }

  & ~ ${O}:active::before {
    /* prettier-ignore */
    transition:
      border-color 0.1s ease-in-out,
      background-color 0.1s ease-in-out,
      color 0.1s ease-in-out;
  }

  ${({theme:e})=>{let t=o({theme:e,variable:`border.emphasis`}),r=o({theme:e,variable:`background.default`}),i=o({theme:e,variable:`foreground.onEmphasis`}),a={theme:e,variable:`background.primaryEmphasis`},s={theme:e,variable:`border.primaryEmphasis`},c=o({...a,transparency:e.opacity[100]}),u=o(s),d=u,f=o({...a,transparency:e.opacity[200]}),p=d,m=o(a),h=d,g={dark:{offset:-100},light:{offset:100}},_={dark:{offset:-200},light:{offset:200}},v=o({...a,...g}),y=o({...s,...g}),b=o({...a,..._}),x=o({...s,..._}),S=o({theme:e,variable:`background.disabled`,transparency:e.opacity[300]});return n`
    & ~ ${O}::before {
      border-color: ${t};
      background-color: ${r};
    }

    & ~ ${O} > svg {
      color: ${i};
    }

    & ~ ${O}:hover::before {
      border-color: ${u};
      background-color: ${c};
    }

    ${l({theme:e,styles:{borderColor:d},selector:`&:focus-visible ~ ${O}::before`})}

    & ~ ${O}:active::before {
      border-color: ${p};
      background-color: ${f};
    }

    &:checked ~ ${O}::before {
      border-color: ${h};
      background-color: ${m};
    }

    &:enabled:checked ~ ${O}:hover::before {
      border-color: ${y};
      background-color: ${v};
    }

    &:enabled:checked ~ ${O}:active::before {
      border-color: ${x};
      background-color: ${b};
    }

    &:disabled ~ ${O}::before {
      border-color: transparent;
      background-color: ${S};
    }
  `}};

  &:disabled ~ ${O} {
    cursor: default;
  }

  ${c};
`,A=e(O).attrs({"data-garden-id":`forms.checkbox_label`})`
  ${c};
`,j=e(k).attrs({"data-garden-id":`forms.checkbox`,type:`checkbox`})`
  & ~ ${A}::before {
    border-radius: ${e=>e.theme.borderRadii.md};
  }

  ${({theme:e})=>{let t={theme:e,variable:`background.primaryEmphasis`},r={theme:e,variable:`border.primaryEmphasis`},i=o(t),a=o(r),s={dark:{offset:-100},light:{offset:100}},c={dark:{offset:-200},light:{offset:200}},l=o({...t,...s}),u=o({...r,...s}),d=o({...t,...c});return n`
    &:indeterminate ~ ${A}::before {
      border-color: ${a};
      background-color: ${i};
    }

    &:enabled:indeterminate ~ ${A}:hover::before {
      border-color: ${u};
      background-color: ${l};
    }

    &:enabled:indeterminate ~ ${A}:active::before {
      border-color: ${o({...r,...c})};
      background-color: ${d};
    }

    &:disabled:indeterminate ~ ${A}::before {
      border-color: transparent;
      background-color: ${o({theme:e,variable:`background.disabled`,transparency:e.opacity[300]})};
    }
  `}};

  ${c};
`,M=(0,y.createContext)(void 0),N=()=>(0,y.useContext)(M),P=`forms.input`,ee=e=>e===`warning`||e===`error`,te=e.input.attrs(e=>({"data-garden-id":P,"aria-invalid":ee(e.$validation)}))`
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

  ${({theme:e,$isBare:t,$isCompact:r})=>{let i=e.fontSizes.md,o=`${e.space.base*3}px`,c,l,d,f;r?(c=`${e.space.base*8}px`,l=`${e.space.base*1.5}px`,d=a(`${e.fontSizes.sm} - 1`),f=`${e.space.base*6}px`):(c=`${e.space.base*10}px`,l=`${e.space.base*2.5}px`,d=e.fontSizes.sm,f=`${e.space.base*7}px`);let p=a(`${c} - (${l} * 2) - (${e.borderWidths.sm} * 2)`),m=t?`0`:`${s(l,i)} ${s(o,i)}`,_=a(`(${p} - ${f}) / 2`),y=a(`${l} + ${_} - ${o}`),b=`${e.space.base*5}px`,x=e.iconSizes.md;return n`
    padding: ${m};
    min-height: ${t?`1em`:c};
    line-height: ${u(p,i)};
    font-size: ${i};

    &::-ms-browse {
      font-size: ${d};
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
        padding: ${r?`0 2px`:`1px 3px`}; /* correct color swatch size for Edge */
      }
    }

    &::-moz-color-swatch {
      margin-top: ${_};
      margin-left: ${y};
      width: calc(100% + ${a(`${y} * -2`)});
      height: ${f};
    }

    &::-webkit-calendar-picker-indicator {
      background-position: center;
      background-size: ${x};
      padding: 0;
      width: ${b};
      height: ${b};
    }

    &::-webkit-color-swatch {
      margin: ${_} ${y};
    }

    ${h}:not([hidden]) + &&,
    ${v} + &&,
    ${g} + &&,
    && + ${v},
    && ~ ${g} {
      margin-top: ${e.space.base*(r?1:2)}px;
    }
  `}};

  ${({theme:e,$isBare:t,$isHovered:r,$focusInset:i,$validation:a})=>{let s=o({theme:e,variable:`foreground.default`}),c=t?`transparent`:o({theme:e,variable:`background.default`}),u,d,f,p;a?(a===`success`?f=`border.successEmphasis`:a===`warning`?f=`border.warningEmphasis`:a===`error`&&(f=`border.dangerEmphasis`),u=o({theme:e,variable:f}),d=u,p=u):(u=o({theme:e,variable:`border.default`,dark:{offset:-100},light:{offset:100}}),f=`border.primaryEmphasis`,d=o({theme:e,variable:f}),p=d);let m=t?void 0:o({theme:e,variable:`background.disabled`}),h=o({theme:e,variable:`border.disabled`}),g=o({theme:e,variable:`foreground.disabled`}),_=g,v=m,y=`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" focusable="false" viewBox="0 0 16 16" aria-hidden="true" color="${o({theme:e,variable:`foreground.subtle`})}">
      <path fill="currentColor" d="M12.688 5.61a.5.5 0 01.69.718l-.066.062-5 4a.5.5 0 01-.542.054l-.082-.054-5-4a.5.5 0 01.55-.83l.074.05L8 9.359l4.688-3.75z"/>
    </svg>`,b=`url("data:image/svg+xml,${encodeURIComponent(y)}")`;return n`
    border-color: ${r?d:u};
    background-color: ${c};
    color: ${s};

    &::placeholder {
      opacity: 1;
      color: ${_};
    }

    &::-webkit-datetime-edit {
      color: ${_};
    }

    &::-webkit-calendar-picker-indicator {
      background-image: ${b};
    }

    &[readonly],
    &[aria-readonly='true'] {
      background-color: ${v};
    }

    &:hover {
      border-color: ${d};
    }

    ${l({theme:e,inset:i,color:{variable:f},styles:{borderColor:p},condition:!t})}

    &::-webkit-calendar-picker-indicator:focus-visible {
      ${l({theme:e})}
    }

    &:disabled,
    &[aria-disabled='true'] {
      border-color: ${h};
      background-color: ${m};
      color: ${g};
    }
  `}};

  &:disabled {
    cursor: default;
  }

  ${c};
`,ne=e.div.attrs({"data-garden-id":`forms.field`})`
  position: relative; /* [1] */
  direction: ${e=>e.theme.rtl?`rtl`:`ltr`};
  margin: 0; /* [2] */
  border: 0; /* [2] */
  padding: 0; /* [2] */
  font-size: 0; /* [3] */

  ${c};
`,F=`forms.toggle_label`,I=e=>{let t=e.theme.space.base*10,r=t+e.theme.space.base*2;return n`
    padding-${e.theme.rtl?`right`:`left`}: ${r}px;

    &[hidden] {
      padding-${e.theme.rtl?`right`:`left`}: ${t}px;
    }
  `},L=e(A).attrs({"data-garden-id":F})`
  ${e=>I(e)};

  ${c};
`,R=e(v).attrs({"data-garden-id":`forms.radio_hint`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 6px`)};

  ${c};
`,z=e(R).attrs({"data-garden-id":`forms.checkbox_hint`})`
  ${c};
`,B=e(v).attrs({"data-garden-id":`forms.toggle_hint`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 12px`)};

  ${c};
`,V=y.forwardRef((e,t)=>{let{hasHint:n,setHasHint:r,getHintProps:i}=C()||{},a=T();(0,y.useEffect)(()=>(!n&&r&&r(!0),()=>{n&&r&&r(!1)}),[n,r]);let o;o=a===`checkbox`?z:a===`radio`?R:a===`toggle`?B:v;let s=e;return i&&(s=i(s)),y.createElement(o,{ref:t,...s})});V.displayName=`Field.Hint`;var H=e(g).attrs({"data-garden-id":`forms.radio_message`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 6px`)};

  ${c};
`,U=e(H).attrs({"data-garden-id":`forms.checkbox_message`})`
  ${c};
`,W=e(g).attrs({"data-garden-id":`forms.toggle_message`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 12px`)};

  & ${_} {
    ${e=>e.theme.rtl?`right`:`left`}: ${e=>a(`${e.theme.space.base} * 10px - ${e.theme.iconSizes.md}`)};
  }

  ${c};
`,G={error:(0,y.forwardRef)((e,t)=>(0,b.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,b.jsx)(`path`,{fill:`currentColor`,d:`M10 12.166a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6.333c.46 0 .833.374.833.834v3.75a.833.833 0 0 1-1.666 0v-3.75c0-.46.373-.834.833-.834`}),(0,b.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.667A8.333 8.333 0 1 1 1.667 10 8.333 8.333 0 0 1 10 1.667m0 1.666a6.667 6.667 0 1 0 0 13.334 6.667 6.667 0 0 0 0-13.334`})]})),warning:(0,y.forwardRef)((e,t)=>(0,b.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,b.jsx)(`path`,{fill:`currentColor`,d:`M10 12.292a1.041 1.041 0 1 1 0 2.082 1.041 1.041 0 0 1 0-2.082m0-4.775c.46 0 .833.372.833.833v2.495a.833.833 0 0 1-1.667 0V8.35c0-.46.374-.833.834-.833`}),(0,b.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M7.844 3.738c.963-1.65 3.348-1.65 4.312 0l5.835 10.007c.97 1.664-.23 3.755-2.156 3.755H4.165c-1.926 0-3.126-2.09-2.156-3.755zm2.872.84a.83.83 0 0 0-1.433 0L3.45 14.585a.83.83 0 0 0 .716 1.248h11.67c.6 0 .988-.61.768-1.143l-.052-.105z`})]})),success:(0,y.forwardRef)((e,t)=>(0,b.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,b.jsx)(`path`,{fill:`currentColor`,d:`M11.81 7.034a.833.833 0 1 1 1.381.932l-3.646 5.416a.833.833 0 0 1-1.28.124l-2.188-2.188a.834.834 0 0 1 1.179-1.178l1.472 1.471z`}),(0,b.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.666a8.334 8.334 0 1 1-.001 16.667A8.334 8.334 0 0 1 10 1.666m0 1.667a6.667 6.667 0 1 0 0 13.335 6.667 6.667 0 0 0 0-13.335`})]}))},K=({validation:e,children:t,...n})=>{let r=e?G[e]:void 0;return y.createElement(_,{"aria-hidden":!1,role:`img`,...n},r?y.createElement(r,null):t)};K.displayName=`Field.MessageIcon`;var q=y.forwardRef(({validation:e,validationLabel:t,children:n,...r},i)=>{let{hasMessage:a,setHasMessage:o,getMessageProps:s}=C()||{},c=T();(0,y.useEffect)(()=>(!a&&o&&o(!0),()=>{a&&o&&o(!1)}),[a,o]);let l;l=c===`checkbox`?U:c===`radio`?H:c===`toggle`?W:g;let u={$validation:e,$validationLabel:t,...r};s&&(u=s(u));let f=d(q,u,`$validationLabel`,e,e!==void 0);return y.createElement(l,{ref:i,...u},!!e&&y.createElement(K,{validation:e,"aria-label":f}),n)});q.displayName=`Field.Message`;var J=e((0,y.forwardRef)((e,t)=>(0,b.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`,ref:t,...e,children:(0,b.jsx)(`circle`,{cx:6,cy:6,r:2,fill:`currentColor`})}))).attrs({"data-garden-id":`forms.radio_svg`})`
  transition: opacity 0.25s ease-in-out;
  opacity: 0;

  ${k}:checked ~ ${O} > & {
    opacity: 1;
  }

  ${c};
`,Y=e((0,y.forwardRef)((e,t)=>(0,b.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`,ref:t,...e,children:(0,b.jsx)(`circle`,{cx:8,cy:8,r:6,fill:`currentColor`})}))).attrs({"data-garden-id":`forms.toggle_svg`})`
  transition: all 0.15s ease-in-out;

  ${c};
`,X=e(x)`
  width: ${e=>m(e.theme,!0)};
  height: ${e=>m(e.theme,!0)};
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${j}:checked ~ ${A} > & {
    opacity: 1;
  }

  ${j}:indeterminate ~ ${A} > & {
    opacity: 0;
  }

  ${c};
`,re=e((0,y.forwardRef)((e,t)=>(0,b.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:(0,b.jsx)(`path`,{fill:`currentColor`,d:`M14.032 2.5c.44 0 .818 0 1.13.025.33.027.657.087.973.247a2.5 2.5 0 0 1 1.092 1.093c.161.316.22.643.248.973.025.312.025.69.025 1.13v8.064c0 .44 0 .818-.025 1.13-.027.33-.087.657-.248.973a2.5 2.5 0 0 1-1.092 1.092c-.316.161-.644.22-.973.248-.312.025-.69.025-1.13.025H5.968c-.44 0-.818 0-1.13-.025-.33-.027-.657-.087-.973-.248a2.5 2.5 0 0 1-1.093-1.092c-.16-.316-.22-.644-.247-.973-.025-.312-.025-.69-.025-1.13V5.968c0-.44 0-.818.025-1.13.027-.33.087-.657.247-.973a2.5 2.5 0 0 1 1.093-1.093c.316-.16.643-.22.973-.247.312-.025.69-.025 1.13-.025z`})})))`
  width: ${e=>m(e.theme,!0)};
  height: ${e=>m(e.theme,!0)};
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${j}:indeterminate ~ ${A} > & {
    opacity: 1;
  }

  ${c};
`,Z=y.forwardRef(({children:e,isRegular:t,...n},r)=>{let i=C(),a=N(),o=T(),s=a&&t===void 0?!0:t,c=n;if(i&&(c=i.getLabelProps(c),o===void 0)){let{setIsLabelActive:e,setIsLabelHovered:t}=i;c.onMouseUp=f(n.onMouseUp,()=>{e(!1)}),c.onMouseDown=f(n.onMouseDown,()=>{e(!0)}),c.onMouseEnter=f(n.onMouseEnter,()=>{t(!0)}),c.onMouseLeave=f(n.onMouseLeave,()=>{t(!1)})}return o===`radio`?y.createElement(O,{ref:r,...c,$isRegular:s},y.createElement(J,null),e):o===`checkbox`?(c.onClick=f(c.onClick,e=>{let t=navigator?.userAgent.toLowerCase().indexOf(`firefox`)>-1;if(i&&t&&e.target instanceof Element){let t=e.target.getAttribute(`for`);if(!t)return;let n=document.getElementById(t);n&&n.type===`checkbox`&&(e.shiftKey&&(n.click(),n.checked=!0),n.focus())}}),y.createElement(A,{ref:r,...c,$isRegular:s},y.createElement(X,null),y.createElement(re,null),e)):o===`toggle`?y.createElement(L,{ref:r,...c,$isRegular:s},y.createElement(Y,null),e):y.createElement(h,{ref:r,...c,$isRegular:s},e)});Z.displayName=`Field.Label`;var Q=y.forwardRef((e,t)=>{let[n,r]=(0,y.useState)(!1),[i,a]=(0,y.useState)(!1),[o,s]=(0,y.useState)(!1),[c,l]=(0,y.useState)(!1),{getInputProps:u,getMessageProps:d,...f}=p({idPrefix:e.id,hasHint:n,hasMessage:i}),m=(0,y.useMemo)(()=>({...f,getInputProps:u,getMessageProps:d,isLabelActive:o,setIsLabelActive:s,isLabelHovered:c,setIsLabelHovered:l,hasHint:n,setHasHint:r,hasMessage:i,setHasMessage:a}),[f,u,d,o,c,n,i]);return y.createElement(S.Provider,{value:m},y.createElement(ne,{...e,ref:t}))});Q.displayName=`Field`;var $=Q;$.Hint=V,$.Label=Z,$.Message=q;var ie=(0,y.forwardRef)(({title:e,titleId:t,...n},r)=>(0,b.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,b.jsx)(`title`,{id:t,children:e}):null,(0,b.jsx)(`path`,{fill:`currentColor`,d:`M9.442 6.904v9.294H1.75l7.692-9.294Zm0-3.334a3.857 3.857 0 0 1-3.846 3.846A3.857 3.857 0 0 1 1.75 3.57h7.692Zm1.282 12.63a3.857 3.857 0 0 1 3.846-3.847 3.857 3.857 0 0 1 3.847 3.846h-7.693Zm0-3.334V3.57h7.693l-7.693 9.295Z`})]}));export{C as i,$ as n,te as r,ie as t};