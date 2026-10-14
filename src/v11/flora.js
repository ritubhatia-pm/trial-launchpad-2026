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
  emphasis: (theme) => getColor({ theme, variable: 'background.emphasis' }),
  onEmphasis: (theme) => getColor({ theme, variable: 'foreground.onEmphasis' }),
  link: (theme) => getColor({ theme, variable: 'foreground.primary' }),
  border: (theme) => getColor({ theme, variable: 'border.default' }),
  logoFg: (theme) =>
    getColor({ theme, hue: 'chromeHue', light: { shade: 800 }, dark: { shade: 500 } }),
  success: (theme) => getColor({ theme, variable: 'foreground.success' }),
  successSoft: (theme) => getColor({ theme, variable: 'background.success' }),
  successBorder: (theme) => getColor({ theme, variable: 'border.success' }),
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
};

export function tone(theme, key) {
  return TOKEN[key](theme);
}

/** Use inside a styled-component rule: `color: ${paint('titleFg')};` */
export const paint = (key) =>
  ({ theme }) =>
    tone(theme, key);

/** Flora type scale. H1 is the XXXL heading: 36 / 44, semibold. */
export const type = {
  h1: css`
    font-size: ${({ theme }) => theme.fontSizes.xxxl};
    line-height: ${({ theme }) => theme.lineHeights.xxxl};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  `,
  xxl: css`
    font-size: ${({ theme }) => theme.fontSizes.xl};
    line-height: ${({ theme }) => theme.lineHeights.xl};
  `,
  md: css`
    font-size: ${({ theme }) => theme.fontSizes.md};
    line-height: ${({ theme }) => theme.lineHeights.md};
  `,
  sm: css`
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: ${({ theme }) => theme.lineHeights.sm};
  `,
};
