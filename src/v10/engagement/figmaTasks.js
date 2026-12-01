import BotSparkleFillIcon from '@zendeskgarden/svg-icons/src/16/bot-sparkle-fill.svg?react';
import EmailFillIcon from '@zendeskgarden/svg-icons/src/16/email-fill.svg?react';
import UserGroupFillIcon from '@zendeskgarden/svg-icons/src/16/user-group-fill.svg?react';
import NewWindowIcon from '@zendeskgarden/svg-icons/src/16/new-window-stroke.svg?react';

/** Figma Trial Launchpad Enhancement — node 36:11516 task copy. */
export const FIGMA_ENGAGEMENT_TASKS = [
  {
    id: 'sample-ticket',
    title: 'Try a sample ticket',
    description: 'Reply to a customer and see how conversations appear in a ticket.',
    actions: [{ label: 'Reply to sample ticket', variant: 'primary' }],
  },
  {
    id: 'ai-agent',
    title: 'Ask AI Agent questions',
    description: 'Ask your AI agent a few questions and see how it handles them.',
    actions: [{ label: 'Test AI Agent', icon: BotSparkleFillIcon, variant: 'primary' }],
  },
  {
    id: 'knowledge',
    title: 'Set up the Knowledge Center for your users',
    description: 'The more content you add, the more your AI agent can answer.',
    actions: [
      { label: 'Preview Help Center', iconEnd: NewWindowIcon, variant: 'primary' },
      { label: 'Add knowledge', variant: 'basic' },
    ],
  },
  {
    id: 'ticket',
    title: 'Try a real ticket',
    description: 'Bring in a customer email and see how it works in Zendesk.',
    actions: [
      { label: 'Configure email', icon: EmailFillIcon, variant: 'primary' },
      {
        label: 'Forward an email',
        sublabel: 'support@joescoffee.zendesk.com',
        variant: 'share-email',
      },
    ],
  },
  {
    id: 'team',
    title: 'Bring in your team',
    description: 'Invite your teammates to jump in and try it for themselves.',
    actions: [{ label: 'Invite team', icon: UserGroupFillIcon, variant: 'primary' }],
  },
];

/**
 * Engagement demos that skip the sample-ticket journey can start with the
 * first essential already done. V13 leaves this empty (does not pass
 * initialDone) so the check only lands after reply + Solved + Done morph.
 */
export const FIGMA_PRE_COMPLETED = ['sample-ticket'];
