import{a as e,i as t}from"./jsx-runtime-CVKsFo_p.js";import{c as n,g as r,h as i,l as a,n as o,t as s,u as c}from"./StyledBaseIcon-B3qd-eeu.js";import{n as l}from"./focusStyles-CmFP3wUi.js";import{t as u}from"./getLineHeight-CYNya9Zq.js";var d=(e,t=!1)=>t?e.iconSizes.md:e.space.md,f=`forms.input_label`,p=e.label.attrs(e=>({"data-garden-id":e[`data-garden-id`]||f}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  vertical-align: middle; /* support label inline with input layout */
  line-height: ${e=>u(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>o({theme:e.theme,variable:`foreground.default`})};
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
`,m=e(s).attrs({"data-garden-id":`forms.input_message_icon`})`
  width: ${e=>d(e.theme)};
  height: ${e=>d(e.theme)};

  ${i};
`,h=`forms.input_message`,g=e.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||h}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: inline-block;
  position: relative;
  vertical-align: middle; /* support message inline with input layout */

  ${({theme:e,$validation:n})=>{let r=e.fontSizes.sm,i=u(e.iconSizes.md,e.fontSizes.sm),o=`${e.space.base}px`,s=n?a(`${e.space.base*2} + ${e.iconSizes.md}`):void 0;return t`
    padding-${e.rtl?`right`:`left`}: ${s};
    line-height: ${i};
    font-size: ${r};

    ${p}:not([hidden]) + & {
      margin-top: ${o};
    }
  `}};

  ${({theme:e,$validation:n})=>{let r;r=n===`error`?`foreground.danger`:n===`success`?`foreground.success`:n===`warning`?`foreground.warning`:`foreground.subtle`;let i=o({theme:e,variable:r});return t`
    color: ${i};
  `}};

  & ${m} {
    position: absolute;
    top: -1px;
    ${e=>e.theme.rtl?`right`:`left`}: 0;
  }

  ${p}:not([hidden]) + & {
    display: block;
  }

  ${i};
`,_=`forms.input_hint`,v=e.div.attrs(e=>({"data-garden-id":e[`data-garden-id`]||_}))`
  direction: ${e=>e.theme.rtl&&`rtl`};
  display: block;
  vertical-align: middle; /* support hint inline with input layout */
  line-height: ${e=>u(e.theme.space.base*5,e.theme.fontSizes.md)};
  color: ${e=>o({theme:e.theme,variable:`foreground.subtle`})};
  font-size: ${e=>e.theme.fontSizes.md};

  ${i};
`,ee={black:`#000`,white:`#ffffff`,product:{support:`#00a656`,explore:`#30aabc`,gather:`#f6c8be`,guide:`#eb4962`,chat:`#f79a3e`,talk:`#efc93d`,sell:`#c38f00`},grey:{100:`#f7f7f7`,200:`#eae9e8`,300:`#dcdcda`,400:`#b7b7b3`,500:`#999b97`,600:`#8b8e89`,700:`#646864`,800:`#404241`,900:`#2f3130`,1e3:`#202121`,1100:`#19191a`,1200:`#0c0c0d`},blue:{100:`#f3f6fb`,200:`#e4eaf6`,300:`#d4ddf0`,400:`#a3b7df`,500:`#7f9bd3`,600:`#698cd3`,700:`#406cc4`,800:`#284173`,900:`#1f335a`,1e3:`#14213b`,1100:`#0c1322`,1200:`#080c16`},red:{100:`#fbf3f3`,200:`#f7e5e6`,300:`#f3d7d9`,400:`#e5a8ab`,500:`#da8286`,600:`#d46f74`,700:`#c63f46`,800:`#792428`,900:`#5f1c20`,1e3:`#3f1315`,1100:`#260b0d`,1200:`#190708`},yellow:{100:`#faf6da`,200:`#f6eba6`,300:`#eedf7a`,400:`#ccb748`,500:`#b09b0f`,600:`#a08d0e`,700:`#7f7004`,800:`#4c4207`,900:`#3b3405`,1e3:`#262203`,1100:`#171402`,1200:`#0e0d01`},green:{100:`#eff9e6`,200:`#ddf0c9`,300:`#c6e8a1`,400:`#91c466`,500:`#6dab2c`,600:`#649c28`,700:`#4b7d04`,800:`#2f4913`,900:`#25390f`,1e3:`#18250a`,1100:`#0e1606`,1200:`#090e04`},purple:{100:`#f7f4fa`,200:`#eee7f3`,300:`#e5daec`,400:`#c6aed7`,500:`#af8ec7`,600:`#a47ebf`,700:`#8d59b1`,800:`#54356a`,900:`#422953`,1e3:`#2b1b36`,1100:`#191020`,1200:`#100a14`},fuschia:{100:`#f8f4f7`,200:`#f4e7f0`,300:`#eed6e7`,400:`#daa8cc`,500:`#cc83b7`,600:`#c572ac`,700:`#ac4c90`,800:`#692c57`,900:`#4f2040`,1e3:`#35172d`,1100:`#281221`,1200:`#140911`},pink:{100:`#f9f4f5`,200:`#f7e5eb`,300:`#f1d6e0`,400:`#e1a7bc`,500:`#d482a0`,600:`#ce7092`,700:`#b8486e`,800:`#732742`,900:`#571c30`,1e3:`#3b1422`,1100:`#2b111a`,1200:`#17080d`},crimson:{100:`#f9f4f3`,200:`#f7e7e2`,300:`#f1d8d0`,400:`#e4aa99`,500:`#d8856d`,600:`#d17459`,700:`#b55134`,800:`#6d301e`,900:`#522315`,1e3:`#39180f`,1100:`#28140d`,1200:`#160906`},orange:{100:`#fbf4ee`,200:`#fae7d7`,300:`#f5d8be`,400:`#e4ac77`,500:`#d68846`,600:`#ca7a37`,700:`#a55d15`,800:`#63370f`,900:`#4a290c`,1e3:`#331c08`,1100:`#251609`,1200:`#130b03`},lemon:{100:`#fbf6e6`,200:`#fae9c1`,300:`#f6dba0`,400:`#e3af54`,500:`#c99019`,600:`#b88415`,700:`#916816`,800:`#583d01`,900:`#422d00`,1e3:`#2d1f00`,1100:`#221802`,1200:`#110c00`},lime:{100:`#f4f9e2`,200:`#e2f0ae`,300:`#d6e785`,400:`#aec147`,500:`#92a31f`,600:`#859601`,700:`#69760b`,800:`#3e4600`,900:`#2d3400`,1e3:`#1f2400`,1100:`#191b02`,1200:`#0c0e00`},mint:{100:`#eef9f4`,200:`#d5f2e3`,300:`#bbe8d0`,400:`#78c79e`,500:`#47ac77`,600:`#419e6d`,700:`#337d56`,800:`#1c4b33`,900:`#153725`,1e3:`#0e261a`,1100:`#0d1d14`,1200:`#060e0a`},teal:{100:`#eff8f7`,200:`#d5efee`,300:`#bfe5e2`,400:`#7ac4be`,500:`#4aa9a1`,600:`#409b94`,700:`#2a7b74`,800:`#1e4946`,900:`#163634`,1e3:`#112522`,1100:`#0e1c1b`,1200:`#060e0d`},azure:{100:`#f1f7fc`,200:`#d9ecf9`,300:`#c3e2f5`,400:`#82bde8`,500:`#58a1d7`,600:`#4694cc`,700:`#1675ae`,800:`#034669`,900:`#033451`,1e3:`#042435`,1100:`#071b29`,1200:`#030e14`},royal:{100:`#f6f4fb`,200:`#e9e8f7`,300:`#dedaf5`,400:`#b7b1e7`,500:`#9a91e0`,600:`#8c82db`,700:`#6b62c6`,800:`#3b3493`,900:`#2d2278`,1e3:`#1f1853`,1100:`#18143a`,1200:`#0c0920`},kale:{100:`#f1f7f9`,200:`#dfecee`,300:`#cbe1e6`,400:`#93bec6`,500:`#6aa3ae`,600:`#5b95a2`,700:`#417783`,800:`#28474e`,900:`#1e3538`,1e3:`#152426`,1100:`#111b1e`,1200:`#070e0f`}},y=e=>t`
  ${e.fg&&`color: ${e.fg};`}
  ${e.bg&&`background-color: ${e.bg};`}
  ${e.border&&`border-color: ${e.border};`}

  &:hover {
    ${e.hoverFg&&`color: ${e.hoverFg};`}
    ${e.hoverBg&&`background-color: ${e.hoverBg};`}
    ${e.hoverBorder&&`border-color: ${e.hoverBorder};`}
  }

  &:active,
  &[aria-pressed='true'],
  &[aria-pressed='mixed'] {
    ${e.activeFg&&`color: ${e.activeFg};`}
    ${e.activeBg&&`background-color: ${e.activeBg};`}
    ${e.activeBorder&&`border-color: ${e.activeBorder};`}
  }

  &:disabled {
    color: ${o({theme:e.theme,variable:`foreground.disabled`})};
    ${e.disabledBg&&`background-color: ${e.disabledBg};`}
    ${e.disabledBorder&&`border-color: ${e.disabledBorder};`}
  }
`,b=({theme:e,$isPill:n,$isPrimary:r,$isBasic:i,$isNeutral:a,$isDanger:s,$isLink:c,$size:u})=>{let f={},p=!r&&!i&&!c&&!s&&a!==!1?o({theme:e,variable:`border.default`,light:{offset:100},dark:{offset:-100}}):void 0;c&&s?(f.fg=o({theme:e,variable:`foreground.danger`}),f.hoverFg=o({theme:e,variable:`foreground.danger`,light:{offset:100},dark:{offset:-100}}),f.activeFg=o({theme:e,variable:`foreground.danger`,light:{offset:200},dark:{offset:-200}})):c?(f.fg=o({theme:e,variable:`foreground.primary`}),f.hoverFg=o({theme:e,variable:`foreground.primary`,light:{offset:100},dark:{offset:-100}}),f.activeFg=o({theme:e,variable:`foreground.primary`,light:{offset:200},dark:{offset:-200}})):r&&s?(f.bg=o({theme:e,variable:`background.dangerEmphasis`}),f.fg=o({theme:e,variable:`foreground.onEmphasis`}),f.hoverBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:100},dark:{offset:-100}}),f.activeBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:200},dark:{offset:-200}}),f.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):r?(f.bg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.fg=o({theme:e,variable:`foreground.onEmphasis`,light:{offset:0},dark:{offset:0}}),f.hoverBg=o({theme:e,hue:`neutralHue`,light:{shade:800},dark:{shade:200}}),f.activeBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:100}}),f.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):i&&s?(f.fg=o({theme:e,variable:`foreground.danger`}),f.hoverFg=o({theme:e,variable:`foreground.danger`,light:{offset:100},dark:{offset:-100}}),f.hoverBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[100]}),f.activeFg=o({theme:e,variable:`foreground.danger`,light:{offset:200},dark:{offset:-200}}),f.activeBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[200]}),f.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):i?(f.fg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.hoverFg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.hoverBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]}),f.activeFg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.activeBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[200]}),f.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):s?(f.fg=o({theme:e,variable:`foreground.danger`}),f.border=o({theme:e,variable:`border.dangerEmphasis`}),f.hoverFg=o({theme:e,variable:`foreground.danger`,light:{offset:100},dark:{offset:-100}}),f.hoverBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[100]}),f.hoverBorder=o({theme:e,variable:`border.dangerEmphasis`,light:{offset:100},dark:{offset:-100}}),f.activeFg=o({theme:e,variable:`foreground.danger`,light:{offset:200},dark:{offset:-200}}),f.activeBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[200]}),f.activeBorder=o({theme:e,variable:`border.dangerEmphasis`,light:{offset:200},dark:{offset:-200}}),f.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):(f.fg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.border=o({theme:e,hue:`neutralHue`,light:{shade:500},dark:{shade:600}}),f.hoverFg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.hoverBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]}),f.hoverBorder=o({theme:e,hue:`neutralHue`,light:{shade:600},dark:{shade:500}}),f.activeFg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),f.activeBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[200]}),f.activeBorder=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:400}}),f.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]}),f.disabledBorder=`transparent`),a===!1&&!r&&!c&&!s&&(f.fg=o({theme:e,variable:`foreground.primary`}),f.hoverFg=o({theme:e,variable:`foreground.primary`,light:{offset:100},dark:{offset:-100}}),f.activeFg=o({theme:e,variable:`foreground.primary`,light:{offset:200},dark:{offset:-200}}));let m=e.borderRadii.full;c?m=`0`:n===!1&&(m=e.borderRadii.md);let h=!r&&!c&&!s&&a!==!1,g={theme:e,variable:`foreground.subtle`},_={light:{offset:100},dark:{offset:-100}},v={light:{offset:200},dark:{offset:-200}};return t`
    ${!c&&`font-weight: ${e.fontWeights.semibold};`}
    border-radius: ${m};
    ${y({theme:e,...f})}

    ${c&&l({theme:e,condition:!1,styles:{borderRadius:e.borderRadii.sm,outlineColor:o({theme:e,variable:`border.primaryEmphasis`}),outlineOffset:e.shadowWidths.sm}})}

    ${p&&t`
        /*
       * Neutral buttons in an InputGroup share the input's resting border.
       * Interactive, pressed, and disabled states retain their button-specific
       * colors.
       */
        [data-garden-id='forms.input_group']
          &:not(:hover):not(:focus-visible):not(:active):not([aria-pressed='true']):not([aria-pressed='mixed']):not(
            :disabled
          ) {
          border-color: ${p};
        }
      `}

    ${h&&t`
        & [data-garden-id='buttons.icon'] {
          color: ${o(g)};
        }

        &:hover [data-garden-id='buttons.icon'],
        &:focus-visible [data-garden-id='buttons.icon'] {
          color: ${o({...g,..._})};
        }

        &:active [data-garden-id='buttons.icon'],
        &[aria-pressed='true'] [data-garden-id='buttons.icon'],
        &[aria-pressed='mixed'] [data-garden-id='buttons.icon'] {
          color: ${o({...g,...v})};
        }

        &:disabled [data-garden-id='buttons.icon'] {
          color: ${o({theme:e,variable:`foreground.disabled`})};
        }
      `}

    && svg {
      width: ${d(e,u===`small`)};
      height: ${d(e,u===`small`)};
    }
  `},x=({theme:e,$isPill:n,$isPrimary:r,$isBasic:i,$isDanger:a})=>{let s={};return r&&a?(s.bg=o({theme:e,variable:`background.dangerEmphasis`}),s.fg=o({theme:e,variable:`foreground.onEmphasis`}),s.hoverBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:100},dark:{offset:-100}}),s.activeBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:200},dark:{offset:-200}}),s.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):r?(s.bg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),s.fg=o({theme:e,variable:`foreground.onEmphasis`,light:{offset:0},dark:{offset:0}}),s.hoverBg=o({theme:e,hue:`neutralHue`,light:{shade:800},dark:{shade:200}}),s.activeBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:100}}),s.disabledBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]})):a&&!i?(s.fg=o({theme:e,variable:`foreground.danger`}),s.border=o({theme:e,variable:`border.dangerEmphasis`}),s.hoverFg=o({theme:e,variable:`foreground.danger`,light:{offset:100},dark:{offset:-100}}),s.hoverBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[100]}),s.hoverBorder=o({theme:e,variable:`border.dangerEmphasis`,light:{offset:100},dark:{offset:-100}}),s.activeFg=o({theme:e,variable:`foreground.danger`,light:{offset:200},dark:{offset:-200}}),s.activeBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[200]}),s.activeBorder=o({theme:e,variable:`border.dangerEmphasis`,light:{offset:200},dark:{offset:-200}})):a?(s.fg=o({theme:e,variable:`foreground.danger`}),s.hoverFg=o({theme:e,variable:`foreground.danger`,light:{offset:100},dark:{offset:-100}}),s.hoverBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[100]}),s.activeFg=o({theme:e,variable:`foreground.danger`,light:{offset:200},dark:{offset:-200}}),s.activeBg=o({theme:e,variable:`background.dangerEmphasis`,light:{offset:0},dark:{offset:0},transparency:e.opacity[200]})):i?(s.fg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:500}}),s.hoverFg=o({theme:e,hue:`neutralHue`,light:{shade:800},dark:{shade:400}}),s.hoverBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]}),s.activeFg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),s.activeBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[200]})):(s.fg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:500}}),s.border=o({theme:e,hue:`neutralHue`,light:{shade:500},dark:{shade:600}}),s.hoverFg=o({theme:e,hue:`neutralHue`,light:{shade:800},dark:{shade:400}}),s.hoverBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]}),s.hoverBorder=o({theme:e,hue:`neutralHue`,light:{shade:600},dark:{shade:700}}),s.activeFg=o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),s.activeBg=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[200]}),s.activeBorder=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:400}})),t`
    border-radius: ${n===!1?e.borderRadii.md:e.borderRadii.full};
    ${y({theme:e,...s})}

    && svg {
      width: ${e.space.md};
      height: ${e.space.md};
    }
  `},S=e=>({bg:o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}}),hoverBg:o({theme:e,hue:`neutralHue`,light:{shade:800},dark:{shade:200}}),activeBg:o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:100}}),disabledBg:o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[300]})}),C=(e,n)=>t`
  && ~ label + ${v} {
    margin-top: ${e.space.base*(n?1:2)}px;
  }
`,w=({theme:e,$isCompact:n})=>{let{bg:r,hoverBg:i,activeBg:a,disabledBg:s}=S(e),c=o({theme:e,hue:`neutralHue`,light:{shade:500},dark:{shade:600}}),l=o({theme:e,variable:`border.disabled`}),u=o({theme:e,variable:`background.primaryEmphasis`,transparency:e.opacity[100]}),d=o({theme:e,variable:`background.primaryEmphasis`,transparency:e.opacity[200]}),f=o({theme:e,variable:`border.primaryEmphasis`});return t`
    ${C(e,n)}

    /* Shape */
    && ~ label::before {
      border-radius: ${e.borderRadii.sm};
    }

    /* Unchecked default */
    &&:not(:checked):not(:indeterminate) ~ label::before {
      background-color: transparent;
      border: ${e.borderWidths.sm} solid ${c};
    }

    /* Unchecked hover */
    &&:enabled:not(:checked):not(:indeterminate) ~ label:hover::before {
      background-color: ${u};
      border-color: ${f};
    }

    /* Unchecked active */
    &&:enabled:not(:checked):not(:indeterminate) ~ label:active::before {
      background-color: ${d};
      border-color: ${f};
    }

    /* Unchecked disabled */
    &&:disabled:not(:checked):not(:indeterminate) ~ label::before {
      background-color: transparent;
      border-color: ${l};
    }

    /* Checked / indeterminate default: solid neutral fill */
    &&:checked ~ label::before,
    &&:indeterminate ~ label::before {
      background-color: ${r};
      border: ${e.borderWidths.sm} solid transparent;
    }

    /* Checked / indeterminate hover */
    &&:enabled:checked ~ label:hover::before,
    &&:enabled:indeterminate ~ label:hover::before {
      background-color: ${i};
    }

    /* Checked / indeterminate active */
    &&:enabled:checked ~ label:active::before,
    &&:enabled:indeterminate ~ label:active::before {
      background-color: ${a};
    }

    /* Checked / indeterminate disabled */
    &&:disabled:checked ~ label::before,
    &&:disabled:indeterminate ~ label::before {
      background-color: ${s};
    }

    /* Check / dash icon: white when checked */
    &&:checked ~ label > svg,
    &&:indeterminate ~ label > svg {
      color: ${o({theme:e,variable:`foreground.onEmphasis`})};
    }
  `},T=()=>t`
  overflow: hidden;
`,E=({theme:e,$isCompact:n})=>{let r=`${e.space.base*(n?1:2)}px`;return t`
    ${p}:not([hidden]) + &&,
    ${v} + &&,
    ${g} + &&,
    && + ${v},
    && + ${g} {
      margin-top: ${r};
    }
  `},D=`forms.input_message_icon`,O=e=>({theme:n,$validation:r})=>{if(!r)return t``;let i=n.rtl?`right`:`left`,a=`${n.space.base*e}px`,o=`${n.space.base*2}px`;return t`
      /* &&& ties Garden's "label + &" display rule and wins on source order */
      &&& {
        display: flex;
        align-items: flex-start;
        padding-${i}: ${a};
      }

      & [data-garden-id='${D}'] {
        position: static;
        flex-shrink: 0;
        margin-${n.rtl?`left`:`right`}: ${o};
        margin-top: -1px; /* optical alignment, matches Garden */
      }
    `},te=O(6),ne=O(0),re=O(6),k=O(12),A=({theme:e,$isCompact:n})=>{let{bg:r,hoverBg:i,activeBg:a,disabledBg:s}=S(e),c=o({theme:e,hue:`neutralHue`,light:{shade:500},dark:{shade:600}}),l=o({theme:e,variable:`border.disabled`}),u=o({theme:e,variable:`background.primaryEmphasis`,transparency:e.opacity[100]}),d=o({theme:e,variable:`background.primaryEmphasis`,transparency:e.opacity[200]}),f=o({theme:e,variable:`border.primaryEmphasis`});return t`
    ${C(e,n)}

    /* Unchecked default */
    &&:not(:checked) ~ label::before {
      background-color: transparent;
      border: ${e.borderWidths.sm} solid ${c};
    }

    /* Unchecked hover */
    &&:enabled:not(:checked) ~ label:hover::before {
      background-color: ${u};
      border-color: ${f};
    }

    /* Unchecked active */
    &&:enabled:not(:checked) ~ label:active::before {
      background-color: ${d};
      border-color: ${f};
    }

    /* Unchecked disabled */
    &&:disabled:not(:checked) ~ label::before {
      background-color: transparent;
      border-color: ${l};
    }

    /* Checked default: solid neutral fill */
    &&:checked ~ label::before {
      background-color: ${r};
      border: ${e.borderWidths.sm} solid transparent;
    }

    /* Checked hover */
    &&:enabled:checked ~ label:hover::before {
      background-color: ${i};
    }

    /* Checked active */
    &&:enabled:checked ~ label:active::before {
      background-color: ${a};
    }

    /* Checked disabled */
    &&:disabled:checked ~ label::before {
      background-color: ${s};
    }
  `},j=({theme:e})=>{let{bg:n,hoverBg:r,activeBg:i}=S(e);return t`
    /* Checked default: solid neutral fill (matches Figma's checked state) */
    &:has(:checked) {
      background-color: ${n};
    }

    /* Checked hover */
    &:hover:has(:checked) {
      background-color: ${r};
    }

    /* Checked active: not covered by the Figma spec, inferred for parity
     * with checkbox/radio/toggle's checked:active treatment. */
    &:active:has(:checked) {
      background-color: ${i};
    }
  `},M=({theme:e,$isCentered:n})=>{if(n)return t`
    margin-top: ${e.space.base*2}px;
  `},N=({theme:e,$isCompact:n})=>{let{bg:r,hoverBg:i,activeBg:a,disabledBg:s}=S(e),c=o({theme:e,hue:`neutralHue`,shade:600}),l=o({theme:e,variable:`border.disabled`}),u=o({theme:e,hue:`primaryHue`,light:{shade:700},dark:{shade:500},transparency:e.opacity[100]}),d=o({theme:e,hue:`primaryHue`,light:{shade:700},dark:{shade:500},transparency:e.opacity[200]}),f=o({theme:e,variable:`border.primaryEmphasis`}),p=o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{hue:`white`},transparency:e.opacity[100]}),m=o({theme:e,variable:`foreground.onEmphasis`});return t`
    ${C(e,n)}

    /* Track shape */
    && ~ label::before {
      border-radius: ${e.borderRadii.full};
    }

    /* Unchecked default: border-only, transparent fill */
    &&:not(:checked) ~ label::before {
      background-color: transparent;
      border: ${e.borderWidths.sm} solid ${c};
    }

    /* Unchecked hover */
    &&:enabled:not(:checked) ~ label:hover::before {
      background-color: ${u};
      border-color: ${f};
    }

    /* Unchecked active */
    &&:enabled:not(:checked) ~ label:active::before {
      background-color: ${d};
      border-color: ${f};
    }

    /* Unchecked disabled */
    &&:disabled:not(:checked) ~ label::before {
      background-color: transparent;
      border-color: ${l};
    }

    /* Checked default: solid neutral fill */
    &&:checked ~ label::before {
      background-color: ${r};
      border: ${e.borderWidths.sm} solid transparent;
    }

    /* Checked hover */
    &&:enabled:checked ~ label:hover::before {
      background-color: ${i};
    }

    /* Checked active */
    &&:enabled:checked ~ label:active::before {
      background-color: ${a};
    }

    /* Checked disabled */
    &&:disabled:checked ~ label::before {
      background-color: ${s};
    }

    /* Unchecked thumb default: previews the neutral-emphasis fill */
    &&:not(:checked) ~ label > svg {
      color: ${r};
    }

    /* Unchecked thumb hover */
    &&:enabled:not(:checked) ~ label:hover > svg {
      color: ${i};
    }

    /* Unchecked thumb active */
    &&:enabled:not(:checked) ~ label:active > svg {
      color: ${a};
    }

    /* Unchecked thumb disabled */
    &&:disabled:not(:checked) ~ label > svg {
      color: ${p};
    }

    /* Checked thumb: always on-emphasis (white), regardless of state */
    &&:checked ~ label > svg {
      color: ${m};
    }
  `},P=({theme:e})=>t`
  border-radius: ${e.borderRadii.sm};
`,F=({theme:e})=>t`
  margin-inline-start: ${e.space.sm};

  &:first-child {
    margin-inline-start: 0;
  }
`,I=({theme:e})=>t`
  border-radius: ${e.borderRadii.xl};
`,L=({theme:e})=>t`
  border-radius: ${e.borderRadii.xl};
`,R=({theme:e})=>t`
  padding-top: ${e.space.xs};
`,z=({theme:e})=>t`
  padding-top: ${e.space.sm};
`,B=({theme:e})=>`${e.space.base/2}px`,V=`> li:not([data-garden-id='dropdowns.menu.separator']) + li:not([data-garden-id='dropdowns.menu.separator'])`,H=({theme:e,$isActive:n,$type:r})=>{if(r===`group`)return``;let i=n&&r!==`header`;return t`
    border-radius: ${e.borderRadii.sm};

    ${i&&t`
        overflow: hidden;
        box-shadow: none;

        &::before {
          position: absolute;
          box-sizing: border-box;
          top: 0;
          bottom: 0;
          inset-inline-start: 0;
          width: ${e.space.base}px;
          border-inline-end: ${e.borderWidths.sm} solid ${o({theme:e,variable:`background.default`})};
          background-color: ${o({theme:e,variable:`border.primaryEmphasis`})};
          pointer-events: none;
          content: '';
        }
      `}

    &[aria-disabled='true'] {
      &::before {
        display: none;
      }
    }
  `},U=({theme:e})=>t`
  && {
    padding: ${e.space.xxs};
  }

  ${V} {
    margin-block-start: ${B({theme:e})};
  }
`,W=e=>H(e),G=e=>H(e),K=({theme:e})=>t`
  margin: ${e.space.xxs} ${e.space.xs};
`,q=({theme:e})=>t`
  ${V} {
    margin-block-start: ${B({theme:e})};
  }
`,J=({theme:e,$type:t})=>{switch(t){case`success`:return o({theme:e,hue:`successHue`,light:{shade:200},dark:{shade:900}});case`error`:return o({theme:e,hue:`dangerHue`,light:{shade:200},dark:{shade:900}});case`warning`:return o({theme:e,hue:`warningHue`,light:{shade:200},dark:{shade:900}});case`info`:return o({theme:e,hue:`neutralHue`,light:{shade:200},dark:{shade:900}});default:return o({theme:e,hue:`neutralHue`,light:{shade:200},dark:{shade:900}})}},Y=({theme:e,$type:t})=>{switch(t){case`success`:return o({theme:e,variable:`foreground.successEmphasis`});case`error`:return o({theme:e,variable:`foreground.dangerEmphasis`});case`warning`:return o({theme:e,variable:`foreground.warningEmphasis`});case`info`:return o({theme:e,variable:`foreground.default`});default:return o({theme:e,variable:`foreground.default`})}},X=({theme:e,$type:n})=>t`
  padding: ${e.space.base*4}px ${e.space.base*10}px;
  border-radius: ${e.borderRadii.xl};
  border-color: transparent;
  background-color: ${J({theme:e,$type:n})};
  color: ${Y({theme:e,$type:n})};
`,ie=({theme:e})=>t`
  padding: ${e.space.base*4}px ${e.space.base*10}px;
  border-radius: ${e.borderRadii.xl};
  box-shadow: ${e.shadows.lg(`${e.space.base*4}px`,`${e.space.base*6}px`,o({theme:e,variable:`shadow.medium`}))};
`,ae=({theme:e})=>{let n=o({theme:e,variable:`foreground.subtle`}),r=o({theme:e,variable:`foreground.subtle`,light:{offset:100},dark:{offset:-100}}),i=o({theme:e,variable:`foreground.subtle`,light:{offset:200},dark:{offset:-200}});return t`
    top: ${e.space.base*2}px;
    ${e.rtl?`left`:`right`}: ${e.space.base*2}px;

    color: ${n};

    &:hover {
      color: ${r};
    }

    &:active {
      color: ${i};
    }
  `},oe=({theme:e})=>t`
  ${e.rtl?`right`:`left`}: ${e.space.base*3}px;
  margin-top: 0;
  top: ${e.space.base*4}px;
`,se=({theme:e})=>t`
  border-radius: ${e.borderRadii.xl};
`,Z=(e,t)=>l({theme:e,color:{hue:`neutralHue`,shade:900},styles:t}),ce=({theme:e})=>t`
  && a {
    border-radius: ${e.borderRadii.md};

    /* Preserve the inherited anchor color while focused, matching Garden */
    ${Z(e,{color:`inherit`})}
  }
`,le=({theme:e,isBasic:n,$isBasic:r})=>{let i=n??r;return t`
    ${b({theme:e,$isPrimary:!i,$isBasic:i})}
    ${Z(e)}
  `},ue=({theme:e,alertType:n,$alertType:r})=>{let i=n??r??`info`,a=i===`success`||i===`error`,s=o(a?{theme:e,hue:`white`}:{theme:e,hue:`neutralHue`,shade:900}),c=o(a?{theme:e,hue:`white`,transparency:e.opacity[100]}:{theme:e,hue:`neutralHue`,shade:900,transparency:e.opacity[100]}),l=o(a?{theme:e,hue:`white`,transparency:e.opacity[200]}:{theme:e,hue:`neutralHue`,shade:900,transparency:e.opacity[200]});return t`
    border-radius: ${e.borderRadii.full};
    color: ${s};

    &:hover {
      background-color: ${c};
      color: ${s};
    }

    ${Z(e,{color:s})}

    &:active {
      background-color: ${l};
      color: ${s};
    }
  `},de=[`primaryHue`,`dangerHue`,`warningHue`,`successHue`,`neutralHue`,`chromeHue`],fe=e=>!e||e===`grey`||e===`neutralHue`,pe=(e,t)=>de.includes(t)||Object.prototype.hasOwnProperty.call(e.palette??{},t),me=({theme:e,$hue:t,$isEmphasis:n})=>{if(fe(t))return n?{bg:o({theme:e,hue:`neutralHue`,light:{shade:700},dark:{shade:400}}),fg:o({theme:e,variable:`foreground.onEmphasis`})}:{bg:o({theme:e,hue:`neutralHue`,light:{shade:200},dark:{shade:900}}),fg:o({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:300}})};if(pe(e,t))return n?{bg:o({theme:e,hue:t,light:{shade:700},dark:{shade:600}}),fg:o({theme:e,variable:`foreground.onEmphasis`})}:{bg:o({theme:e,hue:t,light:{shade:200},dark:{shade:900}}),fg:o({theme:e,hue:t,light:{shade:900},dark:{shade:300}})};let r={...e,colors:{...e.colors,base:`light`}},i={...e,colors:{...e.colors,base:`dark`}},a=o({theme:e,hue:t});return{bg:a,fg:c(a,o({theme:i,variable:`foreground.onEmphasis`}),o({theme:r,variable:`foreground.onEmphasis`}),!1)}},he=e=>{let{theme:n}=e,{bg:r,fg:i}=me(e),a=n.rtl?`right`:`left`,o=n.rtl?`left`:`right`,s=`${n.space.base}px`;return t`
    background-color: ${r};
    color: ${i};

    &:hover {
      color: ${i};
    }

    /*
     * Avatar→Icon spacing: a ${n.space.base}px gap to the label plus a small
     * leading inset. The full Avatar→Icon swap and the Tag.Icon slot are
     * deferred (see TAG_RESTYLE_HANDOFF.md, "Out of scope").
     */
    & [data-garden-id='tags.avatar'] {
      margin-${a}: -${s};
      margin-${o}: ${s};
    }

    & [data-garden-id='tags.close'] {
      margin-${o}: -${s};
    }
  `},ge={"buttons.button":b,"buttons.icon_button":x},_e={"forms.checkbox":w,"forms.checkbox_message":te,"forms.file":T,"forms.file_upload":E,"forms.input_message":ne,"forms.radio":A,"forms.radio_message":re,"forms.tile":j,"forms.tile_description":M,"forms.toggle":N,"forms.toggle_message":k},ve={"loaders.skeleton":P},ye={"modals.modal":I,"modals.footer_item":F,"modals.tooltip_dialog":L,"modals.tooltip_dialog.body":R,"modals.tooltip_dialog.footer":z,"modals.tooltip_dialog.footer_item":F,"modals.close":x,"modals.drawer_modal.close":x,"modals.drawer_modal.footer_item":F,"modals.tooltip_dialog.close":x},be={"dropdowns.menu":U,"dropdowns.menu.item":W,"dropdowns.menu.item_anchor":G,"dropdowns.menu.separator":K,"dropdowns.menu.item_group":q},xe={"notifications.alert":X,"notifications.well":se,"notifications.notification":ie,"notifications.close":ae,"notifications.icon":oe,"notifications.global_alert":ce,"notifications.global_alert.button":le,"notifications.global_alert.close":ue},Q={"tags.tag_view":he},{product:Se,...Ce}=ee,we={primaryHue:`blue`,dangerHue:`red`,warningHue:`yellow`,successHue:`green`,neutralHue:`grey`,chromeHue:`kale`,variables:{dark:{background:{default:`neutralHue.1100`,raised:`neutralHue.1000`,recessed:`neutralHue.1200`,subtle:`neutralHue.1000`,emphasis:`neutralHue.600`,success:`successHue.1000`,warning:`warningHue.1000`,danger:`dangerHue.1000`,primaryEmphasis:`primaryHue.600`,successEmphasis:`successHue.600`,warningEmphasis:`warningHue.600`,dangerEmphasis:`dangerHue.600`,disabled:`rgba(white, 100)`},border:{default:`neutralHue.800`,emphasis:`neutralHue.600`,subtle:`neutralHue.900`,success:`successHue.900`,warning:`warningHue.900`,danger:`dangerHue.900`,primaryEmphasis:`primaryHue.600`,successEmphasis:`successHue.600`,warningEmphasis:`warningHue.600`,dangerEmphasis:`dangerHue.600`,disabled:`neutralHue.800`},foreground:{default:`neutralHue.300`,subtle:`neutralHue.500`,onEmphasis:`neutralHue.1100`,primary:`primaryHue.600`,success:`successHue.400`,warning:`warningHue.400`,danger:`dangerHue.400`,successEmphasis:`successHue.300`,warningEmphasis:`warningHue.300`,dangerEmphasis:`dangerHue.300`,disabled:`neutralHue.700`},shadow:{small:`rgba(neutralHue.1200, 1100)`,medium:`rgba(neutralHue.1200, 800)`,large:`rgba(neutralHue.1200, 1000)`}},light:{background:{default:`palette.white`,raised:`palette.white`,recessed:`neutralHue.100`,subtle:`neutralHue.100`,emphasis:`neutralHue.700`,success:`successHue.100`,warning:`warningHue.100`,danger:`dangerHue.100`,primaryEmphasis:`primaryHue.700`,successEmphasis:`successHue.700`,warningEmphasis:`warningHue.700`,dangerEmphasis:`dangerHue.700`,disabled:`rgba(neutralHue.700, 100)`},border:{default:`neutralHue.300`,emphasis:`neutralHue.600`,subtle:`neutralHue.200`,success:`successHue.300`,warning:`warningHue.300`,danger:`dangerHue.300`,primaryEmphasis:`primaryHue.700`,successEmphasis:`successHue.700`,warningEmphasis:`warningHue.700`,dangerEmphasis:`dangerHue.700`,disabled:`neutralHue.300`},foreground:{default:`neutralHue.900`,subtle:`neutralHue.700`,onEmphasis:`palette.white`,primary:`primaryHue.700`,success:`successHue.700`,warning:`warningHue.700`,danger:`dangerHue.700`,successEmphasis:`successHue.900`,warningEmphasis:`warningHue.900`,dangerEmphasis:`dangerHue.900`,disabled:`neutralHue.600`},shadow:{small:`rgba(neutralHue.1200, 200)`,medium:`rgba(neutralHue.1200, 200)`,large:`rgba(neutralHue.1200, 200)`}}}},$=(e=r)=>({...e,components:{...e.components,...ge,..._e,...ve,...be,...ye,...xe,...Q},borders:{...e.borders},borderRadii:{...e.borderRadii,xs:`2px`,sm:`4px`,md:`8px`,lg:`12px`,xl:`16px`,xxl:`24px`,full:`9999px`},borderStyles:{...e.borderStyles},borderWidths:{...e.borderWidths},breakpoints:{...e.breakpoints},fonts:{...e.fonts},fontSizes:{...e.fontSizes},fontWeights:{...e.fontWeights},iconSizes:{...e.iconSizes},lineHeights:{...e.lineHeights},opacity:{...e.opacity},shadowWidths:{...e.shadowWidths},shadows:{...e.shadows},space:{...e.space},colors:{...e.colors,...we,base:e.colors?.base??`light`},palette:{...e.palette,...Ce}}),Te=$();export{m as a,g as i,$ as n,p as o,v as r,d as s,Te as t};