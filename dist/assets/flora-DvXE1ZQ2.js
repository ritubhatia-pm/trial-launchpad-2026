import{c as e,x as t}from"./PrototypeToolsGate-DCQQruGL.js";var n={canvas:t=>e({theme:t,variable:`background.subtle`}),surface:t=>e({theme:t,variable:`background.default`}),recessed:t=>e({theme:t,variable:`background.recessed`}),titleFg:t=>e({theme:t,variable:`foreground.default`}),bodyFg:t=>e({theme:t,variable:`foreground.subtle`}),labelFg:t=>e({theme:t,variable:`foreground.subtle`}),mutedFg:t=>e({theme:t,hue:`grey`,light:{shade:500},dark:{shade:500}}),emphasis:t=>e({theme:t,variable:`background.emphasis`}),onEmphasis:t=>e({theme:t,variable:`foreground.onEmphasis`}),link:t=>e({theme:t,variable:`foreground.primary`}),border:t=>e({theme:t,variable:`border.default`}),borderSubtle:t=>e({theme:t,hue:`grey`,light:{shade:300},dark:{shade:700}}),logoFg:t=>e({theme:t,hue:`chromeHue`,light:{shade:800},dark:{shade:500}}),success:t=>e({theme:t,variable:`foreground.success`}),successSoft:t=>e({theme:t,variable:`background.success`}),successBorder:t=>e({theme:t,variable:`border.success`}),successEmphasis:t=>e({theme:t,variable:`border.successEmphasis`}),setup:t=>e({theme:t,hue:`purple`,light:{shade:600},dark:{shade:400}}),setupSoft:t=>e({theme:t,hue:`purple`,light:{shade:100},dark:{shade:1100}}),setupBorder:t=>e({theme:t,hue:`purple`,light:{shade:600},dark:{shade:400},transparency:t.opacity[400]}),setupMuted:t=>e({theme:t,hue:`purple`,light:{shade:700},dark:{shade:300}}),agentBg:t=>e({theme:t,variable:`background.emphasis`}),chatBg:t=>e({theme:t,variable:`background.recessed`}),skillPlaceholder:t=>e({theme:t,hue:`grey`,light:{shade:200},dark:{shade:800}}),matcha:()=>`#D1F470`,retailAccent:()=>`#6DAB2C`};function r(e,t){return n[t](e)}var i={h1:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.xxxl};
    line-height: ${({theme:e})=>e.lineHeights.xxxl};
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.396px;
  `,xxl:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.xl};
    line-height: ${({theme:e})=>e.lineHeights.xl};
    font-style: normal;
  `,xl:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: 22px;
    line-height: 28px;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.352px;
  `,display:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.xxl};
    line-height: ${({theme:e})=>e.lineHeights.xxl};
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.354px;
  `,lg:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.lg};
    line-height: ${({theme:e})=>e.lineHeights.lg};
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: -0.45px;
  `,md:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.md};
    line-height: ${({theme:e})=>e.lineHeights.md};
    font-weight: ${({theme:e})=>e.fontWeights.regular};
    font-style: normal;
    letter-spacing: -0.154px;
    font-feature-settings: 'liga' off, 'clig' off;
  `,sm:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.sm};
    line-height: ${({theme:e})=>e.lineHeights.sm};
    font-style: normal;
  `};export{i as n,r as t};