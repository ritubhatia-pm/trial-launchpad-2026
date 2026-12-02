/**
 * Engagement explorations registry.
 * Naming: A1, B2, C3… — add entries only when Suhail describes the next variant.
 *
 * `changes[].target` maps to data-change-target hooks in the Launchpad UI so
 * “Highlight changes” can outline the improved surfaces.
 */
export const ENGAGEMENT_VARIANTS = [
  {
    id: 'a1',
    badge: 'A1',
    title: 'CTA breathe on Ask AI',
    body:
      'After the sample ticket lands, soft wash + a slow breathe on “Test your AI agent”. Breathe leaves when you open another task and returns when you come back.',
    highlightVariant: 'pulse',
    launchpadHref: './a1/',
    flowHref: './a1/flow/',
    changes: [
      {
        id: 'cta-breathe',
        title: 'CTA breathe',
        detail: 'Slow pulse ring on “Test your AI agent”.',
        target: 'cta-breathe',
      },
      {
        id: 'soft-wash',
        title: 'Soft wash',
        detail: 'Page header, section header, and non-focus tasks dim while Ask AI is emphasized.',
        target: 'soft-wash',
      },
      {
        id: 'focus-card',
        title: 'Focus card',
        detail: 'Ask AI card gets a static blue tint (no card-level breathe).',
        target: 'focus-card',
      },
      {
        id: 'dismiss-restore',
        title: 'Dismiss & restore',
        detail: 'Breathe stops when you open another task; returns when you reopen Ask AI.',
        target: null,
      },
    ],
  },
];

export function getEngagementVariant(id) {
  return ENGAGEMENT_VARIANTS.find((variant) => variant.id === id) || null;
}
