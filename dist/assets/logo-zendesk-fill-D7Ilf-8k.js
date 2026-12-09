import{a as e,f as t,i as n,t as r,u as i}from"./jsx-runtime-CVKsFo_p.js";import{l as a,n as o,o as s,p as c}from"./StyledBaseIcon-Bn8rLrjh.js";import{n as l}from"./focusStyles-DSwIdqoX.js";import{t as u}from"./getLineHeight-DU50un4b.js";import{t as d}from"./useText-o72zBTo1.js";import{r as f,t as p}from"./index.esm-BGa8Vgek.js";import{i as m,n as h,r as g,t as _}from"./StyledHint-ZNPXb7ET.js";var v=t(i()),y=(0,v.createContext)(void 0),b=()=>(0,v.useContext)(y),x=(0,v.createContext)(void 0),S=()=>(0,v.useContext)(x),C=r(),w=`forms.radio_label`,T=e=>{let t=e.theme.space.base*4,r=t+e.theme.space.base*2,i=e.theme.space.base*5;return n`
    padding-${e.theme.rtl?`right`:`left`}: ${r}px;

    &[hidden] {
      padding-${e.theme.rtl?`right`:`left`}: ${t}px;
      height: ${i}px;
      line-height: ${i}px;
    }
  `},E=e(m).attrs({"data-garden-id":w,$isRadio:!0})`
  display: inline-block; /* [1] */
  position: relative;
  cursor: pointer;

  ${e=>T(e)};

  ${c};
`,D=e.input.attrs({"data-garden-id":`forms.radio`,type:`radio`})`
  /* hide <input> but retain accessiblity */
  position: absolute;
  opacity: 0;
  margin: 0;

  & ~ ${E}::before {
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

  & ~ ${E} > svg {
    position: absolute;
  }

  ${({theme:e,$isCompact:t})=>{let r=`${e.space.base*5}px`,i=`${e.space.base*4}px`,o=a(`(${r} - ${i}) / 2`),s=e.iconSizes.sm,c=a(`(${i} - ${s}) / 2`),l=a(`${c} + ${o}`),u=`${e.space.base*(t?1:2)}px`;return n`
    top: ${o};
    width: ${i};
    height: ${i};

    & ~ ${E}::before {
      top: ${o};
      border: ${e.borders.sm};
      background-size: ${e.iconSizes.sm};
      width: ${i};
      height: ${i};
      box-sizing: border-box;
    }

    & ~ ${E} > svg {
      top: ${l};
      ${e.rtl?`right`:`left`}: ${c};
      width: ${s};
      height: ${s};
    }

    && ~ ${E} ~ ${h} {
      margin-top: ${u};
    }
  `}};

  &:focus ~ ${E}::before {
    outline: none;
  }

  & ~ ${E}:active::before {
    /* prettier-ignore */
    transition:
      border-color 0.1s ease-in-out,
      background-color 0.1s ease-in-out,
      color 0.1s ease-in-out;
  }

  ${({theme:e})=>{let t=o({theme:e,variable:`border.emphasis`}),r=o({theme:e,variable:`background.default`}),i=o({theme:e,variable:`foreground.onEmphasis`}),a={theme:e,variable:`background.primaryEmphasis`},s={theme:e,variable:`border.primaryEmphasis`},c=o({...a,transparency:e.opacity[100]}),u=o(s),d=u,f=o({...a,transparency:e.opacity[200]}),p=d,m=o(a),h=d,g={dark:{offset:-100},light:{offset:100}},_={dark:{offset:-200},light:{offset:200}},v=o({...a,...g}),y=o({...s,...g}),b=o({...a,..._}),x=o({...s,..._}),S=o({theme:e,variable:`background.disabled`,transparency:e.opacity[300]});return n`
    & ~ ${E}::before {
      border-color: ${t};
      background-color: ${r};
    }

    & ~ ${E} > svg {
      color: ${i};
    }

    & ~ ${E}:hover::before {
      border-color: ${u};
      background-color: ${c};
    }

    ${l({theme:e,styles:{borderColor:d},selector:`&:focus-visible ~ ${E}::before`})}

    & ~ ${E}:active::before {
      border-color: ${p};
      background-color: ${f};
    }

    &:checked ~ ${E}::before {
      border-color: ${h};
      background-color: ${m};
    }

    &:enabled:checked ~ ${E}:hover::before {
      border-color: ${y};
      background-color: ${v};
    }

    &:enabled:checked ~ ${E}:active::before {
      border-color: ${x};
      background-color: ${b};
    }

    &:disabled ~ ${E}::before {
      border-color: transparent;
      background-color: ${S};
    }
  `}};

  &:disabled ~ ${E} {
    cursor: default;
  }

  ${c};
`,O=e(E).attrs({"data-garden-id":`forms.checkbox_label`})`
  ${c};
`,k=e(D).attrs({"data-garden-id":`forms.checkbox`,type:`checkbox`})`
  & ~ ${O}::before {
    border-radius: ${e=>e.theme.borderRadii.md};
  }

  ${({theme:e})=>{let t={theme:e,variable:`background.primaryEmphasis`},r={theme:e,variable:`border.primaryEmphasis`},i=o(t),a=o(r),s={dark:{offset:-100},light:{offset:100}},c={dark:{offset:-200},light:{offset:200}},l=o({...t,...s}),u=o({...r,...s}),d=o({...t,...c}),f=o({...r,...c}),p=o({theme:e,variable:`background.disabled`,transparency:e.opacity[300]});return n`
    &:indeterminate ~ ${O}::before {
      border-color: ${a};
      background-color: ${i};
    }

    &:enabled:indeterminate ~ ${O}:hover::before {
      border-color: ${u};
      background-color: ${l};
    }

    &:enabled:indeterminate ~ ${O}:active::before {
      border-color: ${f};
      background-color: ${d};
    }

    &:disabled:indeterminate ~ ${O}::before {
      border-color: transparent;
      background-color: ${p};
    }
  `}};

  ${c};
`,A=(0,v.createContext)(void 0),j=()=>(0,v.useContext)(A),M=`forms.input`,N=e=>e===`warning`||e===`error`,ee=e.input.attrs(e=>({"data-garden-id":M,"aria-invalid":N(e.$validation)}))`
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

  ${({theme:e,$isBare:t,$isCompact:r})=>{let i=e.fontSizes.md,o=`${e.space.base*3}px`,c,l,d,f;r?(c=`${e.space.base*8}px`,l=`${e.space.base*1.5}px`,d=a(`${e.fontSizes.sm} - 1`),f=`${e.space.base*6}px`):(c=`${e.space.base*10}px`,l=`${e.space.base*2.5}px`,d=e.fontSizes.sm,f=`${e.space.base*7}px`);let p=a(`${c} - (${l} * 2) - (${e.borderWidths.sm} * 2)`),g=t?`0`:`${s(l,i)} ${s(o,i)}`,v=a(`(${p} - ${f}) / 2`),y=a(`${l} + ${v} - ${o}`),b=`${e.space.base*5}px`,x=e.iconSizes.md;return n`
    padding: ${g};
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
      margin-top: ${v};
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
      margin: ${v} ${y};
    }

    ${m}:not([hidden]) + &&,
    ${_} + &&,
    ${h} + &&,
    && + ${_},
    && ~ ${h} {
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
`,te=e.div.attrs({"data-garden-id":`forms.field`})`
  position: relative; /* [1] */
  direction: ${e=>e.theme.rtl?`rtl`:`ltr`};
  margin: 0; /* [2] */
  border: 0; /* [2] */
  padding: 0; /* [2] */
  font-size: 0; /* [3] */

  ${c};
`,ne=`forms.toggle_label`,P=e=>{let t=e.theme.space.base*10,r=t+e.theme.space.base*2;return n`
    padding-${e.theme.rtl?`right`:`left`}: ${r}px;

    &[hidden] {
      padding-${e.theme.rtl?`right`:`left`}: ${t}px;
    }
  `},F=e(O).attrs({"data-garden-id":ne})`
  ${e=>P(e)};

  ${c};
`,I=e(_).attrs({"data-garden-id":`forms.radio_hint`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 6px`)};

  ${c};
`,L=e(I).attrs({"data-garden-id":`forms.checkbox_hint`})`
  ${c};
`,R=e(_).attrs({"data-garden-id":`forms.toggle_hint`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 12px`)};

  ${c};
`,z=v.forwardRef((e,t)=>{let{hasHint:n,setHasHint:r,getHintProps:i}=b()||{},a=S();(0,v.useEffect)(()=>(!n&&r&&r(!0),()=>{n&&r&&r(!1)}),[n,r]);let o;o=a===`checkbox`?L:a===`radio`?I:a===`toggle`?R:_;let s=e;return i&&(s=i(s)),v.createElement(o,{ref:t,...s})});z.displayName=`Field.Hint`;var B=e(h).attrs({"data-garden-id":`forms.radio_message`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 6px`)};

  ${c};
`,V=e(B).attrs({"data-garden-id":`forms.checkbox_message`})`
  ${c};
`,H=e(h).attrs({"data-garden-id":`forms.toggle_message`})`
  padding-${e=>e.theme.rtl?`right`:`left`}:
    ${e=>a(`${e.theme.space.base} * 12px`)};

  & ${g} {
    ${e=>e.theme.rtl?`right`:`left`}: ${e=>a(`${e.theme.space.base} * 10px - ${e.theme.iconSizes.md}`)};
  }

  ${c};
`,U={error:(0,v.forwardRef)((e,t)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,C.jsx)(`path`,{fill:`currentColor`,d:`M10 12.166a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6.333c.46 0 .833.374.833.834v3.75a.833.833 0 0 1-1.666 0v-3.75c0-.46.373-.834.833-.834`}),(0,C.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.667A8.333 8.333 0 1 1 1.667 10 8.333 8.333 0 0 1 10 1.667m0 1.666a6.667 6.667 0 1 0 0 13.334 6.667 6.667 0 0 0 0-13.334`})]})),warning:(0,v.forwardRef)((e,t)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,C.jsx)(`path`,{fill:`currentColor`,d:`M10 12.292a1.041 1.041 0 1 1 0 2.082 1.041 1.041 0 0 1 0-2.082m0-4.775c.46 0 .833.372.833.833v2.495a.833.833 0 0 1-1.667 0V8.35c0-.46.374-.833.834-.833`}),(0,C.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M7.844 3.738c.963-1.65 3.348-1.65 4.312 0l5.835 10.007c.97 1.664-.23 3.755-2.156 3.755H4.165c-1.926 0-3.126-2.09-2.156-3.755zm2.872.84a.83.83 0 0 0-1.433 0L3.45 14.585a.83.83 0 0 0 .716 1.248h11.67c.6 0 .988-.61.768-1.143l-.052-.105z`})]})),success:(0,v.forwardRef)((e,t)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,"aria-hidden":`true`,ref:t,...e,children:[(0,C.jsx)(`path`,{fill:`currentColor`,d:`M11.81 7.034a.833.833 0 1 1 1.381.932l-3.646 5.416a.833.833 0 0 1-1.28.124l-2.188-2.188a.834.834 0 0 1 1.179-1.178l1.472 1.471z`}),(0,C.jsx)(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M10 1.666a8.334 8.334 0 1 1-.001 16.667A8.334 8.334 0 0 1 10 1.666m0 1.667a6.667 6.667 0 1 0 0 13.335 6.667 6.667 0 0 0 0-13.335`})]}))},W=({validation:e,children:t,...n})=>{let r=e?U[e]:void 0;return v.createElement(g,{"aria-hidden":!1,role:`img`,...n},r?v.createElement(r,null):t)};W.displayName=`Field.MessageIcon`;var G=v.forwardRef(({validation:e,validationLabel:t,children:n,...r},i)=>{let{hasMessage:a,setHasMessage:o,getMessageProps:s}=b()||{},c=S();(0,v.useEffect)(()=>(!a&&o&&o(!0),()=>{a&&o&&o(!1)}),[a,o]);let l;l=c===`checkbox`?V:c===`radio`?B:c===`toggle`?H:h;let u={$validation:e,$validationLabel:t,...r};s&&(u=s(u));let f=d(G,u,`$validationLabel`,e,e!==void 0);return v.createElement(l,{ref:i,...u},!!e&&v.createElement(W,{validation:e,"aria-label":f}),n)});G.displayName=`Field.Message`;var K=(0,v.forwardRef)((e,t)=>(0,C.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`,ref:t,...e,children:(0,C.jsx)(`circle`,{cx:6,cy:6,r:2,fill:`currentColor`})})),q=e(K).attrs({"data-garden-id":`forms.radio_svg`})`
  transition: opacity 0.25s ease-in-out;
  opacity: 0;

  ${D}:checked ~ ${E} > & {
    opacity: 1;
  }

  ${c};
`,J=(0,v.forwardRef)((e,t)=>(0,C.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,"aria-hidden":`true`,ref:t,...e,children:(0,C.jsx)(`circle`,{cx:8,cy:8,r:6,fill:`currentColor`})})),Y=e(J).attrs({"data-garden-id":`forms.toggle_svg`})`
  transition: all 0.15s ease-in-out;

  ${c};
`,X=(0,v.forwardRef)((e,t)=>(0,C.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`,ref:t,...e,children:(0,C.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:2,d:`m3 6 2 2 4-4`})})),re=e(X)`
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${k}:checked ~ ${O} > & {
    opacity: 1;
  }

  ${k}:indeterminate ~ ${O} > & {
    opacity: 0;
  }

  ${c};
`,ie=(0,v.forwardRef)((e,t)=>(0,C.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:12,height:12,focusable:`false`,viewBox:`0 0 12 12`,"aria-hidden":`true`,ref:t,...e,children:(0,C.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:2,d:`M3 6h6`})})),ae=e(ie)`
  transition: opacity 0.25s ease-in-out;
  opacity: 0;
  pointer-events: none;

  ${k}:indeterminate ~ ${O} > & {
    opacity: 1;
  }

  ${c};
`,Z=v.forwardRef(({children:e,isRegular:t,...n},r)=>{let i=b(),a=j(),o=S(),s=a&&t===void 0?!0:t,c=n;if(i&&(c=i.getLabelProps(c),o===void 0)){let{setIsLabelActive:e,setIsLabelHovered:t}=i;c.onMouseUp=f(n.onMouseUp,()=>{e(!1)}),c.onMouseDown=f(n.onMouseDown,()=>{e(!0)}),c.onMouseEnter=f(n.onMouseEnter,()=>{t(!0)}),c.onMouseLeave=f(n.onMouseLeave,()=>{t(!1)})}return o===`radio`?v.createElement(E,{ref:r,...c,$isRegular:s},v.createElement(q,null),e):o===`checkbox`?(c.onClick=f(c.onClick,e=>{let t=navigator?.userAgent.toLowerCase().indexOf(`firefox`)>-1;if(i&&t&&e.target instanceof Element){let t=e.target.getAttribute(`for`);if(!t)return;let n=document.getElementById(t);n&&n.type===`checkbox`&&(e.shiftKey&&(n.click(),n.checked=!0),n.focus())}}),v.createElement(O,{ref:r,...c,$isRegular:s},v.createElement(re,null),v.createElement(ae,null),e)):o===`toggle`?v.createElement(F,{ref:r,...c,$isRegular:s},v.createElement(Y,null),e):v.createElement(m,{ref:r,...c,$isRegular:s},e)});Z.displayName=`Field.Label`;var Q=v.forwardRef((e,t)=>{let[n,r]=(0,v.useState)(!1),[i,a]=(0,v.useState)(!1),[o,s]=(0,v.useState)(!1),[c,l]=(0,v.useState)(!1),{getInputProps:u,getMessageProps:d,...f}=p({idPrefix:e.id,hasHint:n,hasMessage:i}),m=(0,v.useMemo)(()=>({...f,getInputProps:u,getMessageProps:d,isLabelActive:o,setIsLabelActive:s,isLabelHovered:c,setIsLabelHovered:l,hasHint:n,setHasHint:r,hasMessage:i,setHasMessage:a}),[f,u,d,o,c,n,i]);return v.createElement(y.Provider,{value:m},v.createElement(te,{...e,ref:t}))});Q.displayName=`Field`;var $=Q;$.Hint=z,$.Label=Z,$.Message=G;var oe=(0,v.forwardRef)(({title:e,titleId:t,...n},r)=>(0,C.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,focusable:`false`,viewBox:`0 0 20 20`,ref:r,"aria-labelledby":t,...n,children:[e?(0,C.jsx)(`title`,{id:t,children:e}):null,(0,C.jsx)(`path`,{fill:`currentColor`,d:`M9.442 6.904v9.294H1.75l7.692-9.294Zm0-3.334a3.857 3.857 0 0 1-3.846 3.846A3.857 3.857 0 0 1 1.75 3.57h7.692Zm1.282 12.63a3.857 3.857 0 0 1 3.846-3.847 3.857 3.857 0 0 1 3.847 3.846h-7.693Zm0-3.334V3.57h7.693l-7.693 9.295Z`})]}));export{b as i,$ as n,ee as r,oe as t};