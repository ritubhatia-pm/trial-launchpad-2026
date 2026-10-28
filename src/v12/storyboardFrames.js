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
  {
    id: '04a-manual-business',
    label: '04a — No website · tell us about your business',
    stage: 'onboarding',
    onboarding: { step: 'manual-business' },
  },
  {
    id: '04b-checking',
    label: '04b — Checking your website',
    stage: 'onboarding',
    onboarding: { step: 'checking' },
  },
  {
    id: '04c-industry-confirm',
    label: '04c — Retail industry confirm',
    stage: 'onboarding',
    onboarding: { step: 'industry-confirm' },
  },
  /* Setup frames freeze `buildMs` on BUILD_TIMELINE in OnboardingFlow. */
  {
    id: '05-setup-skeleton-loading-1',
    label: '05 — Setup · opening the website',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 800 },
  },
  {
    id: '06-setup-snapshot',
    label: '06 — Setup · brand color + pages',
    stage: 'onboarding',
    onboarding: {
      step: 'generating',
      buildMs: 6000,
      sidePreview: 'wash-tags',
    },
  },
  {
    id: '07-setup-snapshot-overlay',
    label: '07 — Setup · company identified',
    stage: 'onboarding',
    onboarding: {
      step: 'generating',
      buildMs: 11000,
      sidePreview: 'wash-tags',
    },
  },
  {
    id: '08-setup-card-1-loading-2',
    label: '08 — Setup · brand blurb + tags',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 16500, sidePreview: 'wash-tags' },
  },
  {
    id: '09-setup-card-2-loading-3',
    label: '09 — Setup · drafting knowledge',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 20000 },
  },
  {
    id: '09b-retail-skills-loading',
    label: '09b — Retail · installing skills',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 21000 },
  },
  {
    id: '09c-retail-skills-ready',
    label: '09c — Retail · skills installed',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 26000 },
  },
  {
    id: '10-setup-cards-3',
    label: '10 — Setup · writing the first ticket',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 29500 },
  },
  {
    id: '10b-retail-ticket',
    label: '10b — Retail · writing the first ticket',
    stage: 'onboarding',
    onboarding: { step: 'generating', buildMs: 32000 },
  },
  {
    id: '05d-desc-skeleton',
    label: '05d — No website · loading',
    stage: 'onboarding',
    onboarding: {
      step: 'generating',
      buildMs: 600,
      fromDescription: true,
      businessDescription:
        'Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.',
    },
  },
  {
    id: '06d-desc-card',
    label: '06d — No website · card revealed',
    stage: 'onboarding',
    onboarding: {
      step: 'generating',
      buildMs: 8500,
      fromDescription: true,
      businessDescription:
        'Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.',
    },
  },
  {
    id: '09d-desc-progress',
    label: '09d — No website · learned, building the agent',
    stage: 'onboarding',
    onboarding: {
      step: 'generating',
      buildMs: 12000,
      fromDescription: true,
      businessDescription:
        'Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.',
    },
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
  {
    id: '13d-launchpad-agent-nowebsite',
    label: '13d — Launchpad · agent dock (no website)',
    stage: 'launchpad',
    launchpad: {
      showFloater: true,
      showAgentDock: true,
      showConfetti: false,
      fromDescription: true,
      businessDescription:
        'Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.',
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
