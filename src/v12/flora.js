import { css } from 'styled-components';
import { getColor } from '@zendesk-ui/react-components';

/** Semantic Flora colors. Keys match the names the v11 screens already use. */
const TOKEN = {
  canvas: (theme) => getColor({ theme, variable: 'background.subtle' }),
  surface: (theme) => getColor({ theme, variable: 'background.default' }),
  recessed: (theme) => getColor({ theme, variable: 'background.recessed' }),
  titleFg: (theme) => getColor({ theme, variable: 'foreground.default' }),
  bodyFg: (theme) => getColor({ theme, variable: 'foreground.subtle' }),
  labelFg: (theme) => getColor({ theme, variable: 'foreground.subtle' }),
  /** Pending / inactive row copy (Figma Medium on disabled). */
  mutedFg: (theme) =>
    getColor({ theme, hue: 'grey', light: { shade: 500 }, dark: { shade: 500 } }),
  emphasis: (theme) => getColor({ theme, variable: 'background.emphasis' }),
  onEmphasis: (theme) => getColor({ theme, variable: 'foreground.onEmphasis' }),
  link: (theme) => getColor({ theme, variable: 'foreground.primary' }),
  border: (theme) => getColor({ theme, variable: 'border.default' }),
  borderSubtle: (theme) =>
    getColor({ theme, hue: 'grey', light: { shade: 300 }, dark: { shade: 700 } }),
  logoFg: (theme) =>
    getColor({ theme, hue: 'chromeHue', light: { shade: 800 }, dark: { shade: 500 } }),
  success: (theme) => getColor({ theme, variable: 'foreground.success' }),
  successSoft: (theme) => getColor({ theme, variable: 'background.success' }),
  successBorder: (theme) => getColor({ theme, variable: 'border.success' }),
  /** Flora in-product progress green. The Launchpad checklist uses the same token. */
  successEmphasis: (theme) =>
    getColor({ theme, variable: 'border.successEmphasis' }),
  setup: (theme) =>
    getColor({ theme, hue: 'purple', light: { shade: 600 }, dark: { shade: 400 } }),
  setupSoft: (theme) =>
    getColor({ theme, hue: 'purple', light: { shade: 100 }, dark: { shade: 1100 } }),
  setupBorder: (theme) =>
    getColor({
      theme,
      hue: 'purple',
      light: { shade: 600 },
      dark: { shade: 400 },
      transparency: theme.opacity[400],
    }),
  setupMuted: (theme) =>
    getColor({ theme, hue: 'purple', light: { shade: 700 }, dark: { shade: 300 } }),
  agentBg: (theme) => getColor({ theme, variable: 'background.emphasis' }),
  chatBg: (theme) => getColor({ theme, variable: 'background.recessed' }),
  /** Pending retail-skill pills (Figma 8923:547, #ECEEED). */
  skillPlaceholder: (theme) =>
    getColor({ theme, hue: 'grey', light: { shade: 200 }, dark: { shade: 800 } }),
  /** Zendesk brand Matcha — Greenhouse / brand accent (#D1F470). */
  matcha: () => '#D1F470',
  /** Retail highlight from Figma industry confirm (#6DAB2C). */
  retailAccent: () => '#6DAB2C',
};

export function tone(theme, key) {
  return TOKEN[key](theme);
}

/** Use inside a styled-component rule: `color: ${paint('titleFg')};` */
export const paint = (key) =>
  ({ theme }) =>
    tone(theme, key);

/**
 * Flora type scale (use these instead of hardcoding px/weights).
 * `md` = Medium/Default body: 14/20 regular, fg-subtle pairing via paint('bodyFg').
 */
export const type = {
  /** XXX Large / Bold — welcome H1 (36 / 44). */
  h1: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: ${({ theme }) => theme.fontSizes.xxxl};
    line-height: ${({ theme }) => theme.lineHeights.xxxl};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.396px;
  `,
  xxl: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: ${({ theme }) => theme.fontSizes.xl};
    line-height: ${({ theme }) => theme.lineHeights.xl};
    font-style: normal;
  `,
  /** X Large / Bold — retail confirm decision title (22 / 28). */
  xl: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: 22px;
    line-height: 28px;
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.352px;
  `,
  /** XX Large / Bold — personalization heading (26 / 32). */
  display: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    line-height: ${({ theme }) => theme.lineHeights.xxl};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.354px;
  `,
  /** Large / Bold — brand name in preview (18 / 24). */
  lg: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: ${({ theme }) => theme.fontSizes.lg};
    line-height: ${({ theme }) => theme.lineHeights.lg};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-style: normal;
    letter-spacing: -0.45px;
  `,
  /** Medium/Default — body / supporting copy */
  md: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: ${({ theme }) => theme.fontSizes.md};
    line-height: ${({ theme }) => theme.lineHeights.md};
    font-weight: ${({ theme }) => theme.fontWeights.regular};
    font-style: normal;
    letter-spacing: -0.154px;
    font-feature-settings: 'liga' off, 'clig' off;
  `,
  sm: css`
    font-family: ${({ theme }) => theme.fonts.system};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: ${({ theme }) => theme.lineHeights.sm};
    font-style: normal;
  `,
};
