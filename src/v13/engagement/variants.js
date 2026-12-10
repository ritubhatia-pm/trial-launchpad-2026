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
/** Shared A1 tip+pulse change notes (soft wash removed — tip carries attention). */
const A1_TIP_PULSE_CHANGES = [
  {
    id: 'cta-breathe',
    title: 'CTA breathe',
    detail: 'Slow pulse ring on “Test your AI agent”.',
    target: 'cta-breathe',
  },
  {
    id: 'guidance-tip',
    title: 'Guidance tip',
    detail:
      'Dark titled tip after pulse starts; dismiss on outside click, CTA engage, or ~8s auto.',
    target: 'cta-breathe',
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
    detail: 'Tip + pulse stop when you engage or dismiss; restore when you reopen Ask AI.',
    target: null,
  },
];

/**
 * Flora dark titled Tooltip (headline + body) for A1 tip+pulse.
 * Large size shows Tooltip.Title; medium hides it.
 */
/** Flora Code Connect — Trial Launchpad Enhancement 149:7738 */
const FLORA_DARK_TITLED = {
  type: 'dark',
  size: 'large',
  title: 'Try a customer question',
  body: 'See how your AI agent answers in a few seconds.',
  placement: 'bottom-start',
};

export const ENGAGEMENT_VARIANTS = [
  {
    id: 'a1',
    badge: 'Option A1',
    title: 'Tip + pulse · Flora dark (titled)',
    highlightVariant: 'pulse',
    guidanceAppearance: FLORA_DARK_TITLED,
    thumb: 'tip-dark',
    launchpadHref: './a1/',
    flowHref: './a1/flow/',
    changes: A1_TIP_PULSE_CHANGES,
  },
  {
    id: 'a1-dark',
    badge: 'Option A1 · Dark',
    title: 'Tip + pulse · Flora dark (titled)',
    highlightVariant: 'pulse',
    guidanceAppearance: FLORA_DARK_TITLED,
    thumb: 'tip-dark',
    launchpadHref: './a1-dark/',
    flowHref: './a1-dark/flow/',
    changes: A1_TIP_PULSE_CHANGES,
  },
  {
    id: 'a1-compact',
    badge: 'Option A1 · Compact',
    title: 'Tip + pulse · Light (medium titled)',
    highlightVariant: 'pulse',
    guidanceAppearance: { type: 'light', size: 'medium', title: 'Next up' },
    thumb: 'tip-compact',
    launchpadHref: './a1-compact/',
    flowHref: './a1-compact/flow/',
    changes: A1_TIP_PULSE_CHANGES,
  },
  {
    id: 'a1-body',
    badge: 'Option A1 · Body',
    title: 'Tip + pulse · Light (body only)',
    highlightVariant: 'pulse',
    guidanceAppearance: { type: 'light', size: 'large', title: null },
    thumb: 'tip-body',
    launchpadHref: './a1-body/',
    flowHref: './a1-body/flow/',
    changes: A1_TIP_PULSE_CHANGES,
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
