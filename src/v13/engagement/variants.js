/**
 * Latest RTLP content (copy, task order, Edit knowledge) with no engagement
 * attention treatments — no soft wash, CTA pulse, or recommended-task tooltip.
 */
export const CONTENT_BASELINE = {
  id: 'content',
  badge: 'Content',
  title: 'Latest Launchpad content (no highlights)',
  label: 'RTLP content · Launchpad',
  summary:
    'Latest task copy, arrangement, and Edit knowledge — without wash, pulse, or tooltip.',
  flowSummary:
    'Full trial flow with latest Launchpad content — without wash, pulse, or tooltip.',
  highlightVariant: null,
  launchpadHref: './content/',
  flowHref: './content/flow/',
  changes: [
    {
      id: 'knowledge-cta-order',
      title: 'Knowledge CTAs',
      detail: 'Edit knowledge first, Preview second.',
      target: null,
    },
    {
      id: 'edit-knowledge-modal',
      title: 'Edit knowledge',
      detail: 'Opens the edit-and-review articles modal.',
      target: null,
    },
    {
      id: 'task-copy',
      title: 'Task copy & order',
      detail: 'Authored Figma engagement tasks and essentials framing.',
      target: null,
    },
  ],
};

/**
 * Engagement explorations registry.
 * Naming: A1, B2, C3… — add entries only when Suhail describes the next variant.
 *
 * `changes[].target` maps to data-change-target hooks in the Launchpad UI so
 * “Highlight changes” can outline the improved surfaces.
 * `thumb` picks the CSS thumbnail style on the hub.
 */
export const ENGAGEMENT_VARIANTS = [
  {
    id: 'a1',
    badge: 'Option A1',
    title: 'CTA breathe on Ask AI',
    highlightVariant: 'pulse',
    thumb: 'cta-breathe',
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
  {
    id: 'b2',
    badge: 'Option B2',
    title: 'Mask highlight on Ask AI',
    highlightVariant: 'mask',
    thumb: 'cta-mask',
    launchpadHref: './b2/',
    flowHref: './b2/flow/',
    changes: [
      {
        id: 'cta-mask',
        title: 'CTA mask',
        detail: 'Soft dimming veil with a cutout over “Test your AI agent” (no button breathe).',
        target: 'cta-mask',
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
        detail: 'Ask AI card gets a static blue tint.',
        target: 'focus-card',
      },
      {
        id: 'dismiss-restore',
        title: 'Dismiss & restore',
        detail: 'Mask stops when you open another task; returns when you reopen Ask AI.',
        target: null,
      },
    ],
  },
  {
    id: 'c3',
    badge: 'Option C3',
    title: 'Card + CTA breathe',
    highlightVariant: 'card-breathe',
    thumb: 'card-breathe',
    launchpadHref: './c3/',
    flowHref: './c3/flow/',
    changes: [
      {
        id: 'card-breathe',
        title: 'Card breathe',
        detail: 'Ask AI card softly pulses in fill and shadow.',
        target: 'focus-card',
      },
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
        id: 'dismiss-restore',
        title: 'Dismiss & restore',
        detail: 'Card + CTA breathe stop on other tasks; return when you reopen Ask AI.',
        target: null,
      },
    ],
  },
];

export function getEngagementVariant(id) {
  return ENGAGEMENT_VARIANTS.find((variant) => variant.id === id) || null;
}
