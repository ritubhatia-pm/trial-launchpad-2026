/**
 * Canonical tip + pulse motion contract for A1 (prod handoff).
 * Keep V7Launchpad + RecommendedTaskGuidance + GuidanceImplPanel in sync via this file.
 */
export const GUIDANCE_MOTION = {
  /** Flora Tooltip (Code Connect) */
  tooltip: {
    importFrom: '@zendesk-ui/react-components',
    type: 'dark',
    size: 'large',
    placement: 'bottom-start',
    hasArrow: true,
    maxWidthPx: 270,
    paddingPx: 20,
    radiusPx: 16,
    shadow: '0 16px 24px 0 rgba(12, 12, 13, 0.16)',
    bg: '#2f3130',
    fg: '#ffffff',
    title: 'Try a customer question',
    body: 'See how your AI agent answers in a few seconds.',
    figmaNode: 'Trial Launchpad Enhancement · 149:7738',
  },

  /** Sequence after Launchpad / Ask AI card is ready */
  sequence: {
    /** Settle page, then start CTA pulse */
    pulseDelayMs: 1000,
    /** Let ~⅓ of a pulse cycle land before the tip */
    tipAfterPulseMs: 700,
    /** Tip + pulse clear together if the user never engages */
    autoDismissMs: 8000,
  },

  /** Tip entrance (CSS on tip node — not the Floating UI wrapper) */
  tipEnter: {
    /** Wait for Floating UI to finish first layout before animating */
    settleMs: 48,
    durationMs: 420,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fromOpacity: 0,
    fromTranslateYPx: -4,
    /** No scale — scale fights the Flora nubbin and reads as clunky */
    fromScale: 1,
  },

  /**
   * CTA dual-ring pulse (Figma 149:7754) — overlay rings only, no button scale.
   * Peak: 0 0 0 2.2px #2f394154, 0 0 0 4.4px #406cc430
   */
  pulse: {
    cycleMs: 2400,
    easing: 'ease-in-out',
    scalePeak: 1,
    ringPeakPx: 2.2,
    ringPeakColor: 'rgba(47, 57, 65, 0.33)',
    glowPeakPx: 4.4,
    glowPeakColor: 'rgba(64, 108, 196, 0.19)',
    ringRestPx: 0,
    ringRestColor: 'rgba(47, 57, 65, 0)',
    glowRestPx: 0,
    glowRestColor: 'rgba(64, 108, 196, 0)',
    figmaNode: 'Trial Launchpad Enhancement · 149:7754',
  },

  /** Open Ask AI card layout (Figma 162:4588 inside 149:7737) */
  openCard: {
    padding: '24px 20px 40px',
    sectionGapPx: 32,
    actionsIndentPx: 52,
    actionsGapPx: 12,
    fill: '#f3f6fb',
    figmaNode: 'Trial Launchpad Enhancement · 162:4588',
  },

  dismiss: [
    'Pointer outside tip + CTA',
    'Escape',
    'Tip dismiss (X)',
    'Primary CTA click / engage',
    `Auto after ${8000}ms from tip show`,
  ],

  a11y: {
    reducedMotion: 'Skip delays; show tip immediately; no pulse / tip enter animation',
  },
};

export const GUIDANCE_PULSE_DELAY_MS = GUIDANCE_MOTION.sequence.pulseDelayMs;
export const GUIDANCE_TIP_AFTER_PULSE_MS = GUIDANCE_MOTION.sequence.tipAfterPulseMs;
export const GUIDANCE_AUTO_DISMISS_MS = GUIDANCE_MOTION.sequence.autoDismissMs;
export const GUIDANCE_TIP_ENTER_SETTLE_MS = GUIDANCE_MOTION.tipEnter.settleMs;
export const GUIDANCE_TIP_ENTER_MS = GUIDANCE_MOTION.tipEnter.durationMs;
export const GUIDANCE_PULSE_CYCLE_MS = GUIDANCE_MOTION.pulse.cycleMs;
