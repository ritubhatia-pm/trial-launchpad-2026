/**
 * Storyboard freeze for Figma capture.
 * Open `/v12/?v12Frame=<id>` to lock a single visible state.
 */
export const V12_STORYBOARD_FRAMES = [
  {
    id: '01-welcome-title',
    label: '01 — Welcome · title',
    stage: 'onboarding',
    onboarding: {
      step: 'welcome',
      showSubline: false,
      showWebsite: false,
    },
  },
  {
    id: '02-welcome-subline',
    label: '02 — Welcome · subline + spinner',
    stage: 'onboarding',
    onboarding: {
      step: 'welcome',
      showSubline: true,
      showWebsite: false,
    },
  },
  {
    id: '03-welcome-form-enter',
    label: '03 — Welcome · form entering',
    stage: 'onboarding',
    onboarding: {
      step: 'welcome',
      showSubline: false,
      showWebsite: true,
    },
  },
  {
    id: '04-welcome-form',
    label: '04 — Welcome · website form',
    stage: 'onboarding',
    onboarding: {
      step: 'welcome',
      showSubline: false,
      showWebsite: true,
    },
  },
  /* Setup frames freeze `buildMs` on BUILD_TIMELINE in OnboardingFlow. */
  {
    id: '05-setup-skeleton-loading-1',
    label: '05 — Setup · opening the website',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 400 },
  },
  {
    id: '06-setup-snapshot',
    label: '06 — Setup · snapshot captured, reading pages',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 1600 },
  },
  {
    id: '07-setup-snapshot-overlay',
    label: '07 — Setup · company identified',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 3200 },
  },
  {
    id: '08-setup-card-1-loading-2',
    label: '08 — Setup · drafting knowledge (2 of 3)',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 4400 },
  },
  {
    id: '09-setup-card-2-loading-3',
    label: '09 — Setup · training the agent',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 10000 },
  },
  {
    id: '10-setup-cards-3',
    label: '10 — Setup · writing the first ticket',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 16500 },
  },
  {
    id: '11-review',
    label: '11 — Review · profile + Test your AI agent',
    stage: 'onboarding',
    onboarding: { step: 'review' },
  },
  {
    id: '12-launchpad-floater',
    label: '12 — Launchpad · floater',
    stage: 'launchpad',
    launchpad: {
      showFloater: true,
      showAgentDock: false,
      showConfetti: false,
    },
  },
  {
    id: '13-launchpad-agent',
    label: '13 — Launchpad · agent dock',
    stage: 'launchpad',
    launchpad: {
      showFloater: true,
      showAgentDock: true,
      showConfetti: false,
    },
  },
];

export function getStoryboardFrameFromSearch(search = '') {
  try {
    const params = new URLSearchParams(search);
    const id = params.get('v12Frame');
    if (!id) return null;
    return V12_STORYBOARD_FRAMES.find((f) => f.id === id) || null;
  } catch {
    return null;
  }
}
