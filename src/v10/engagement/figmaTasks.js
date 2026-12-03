import BotSparkleFillIcon from '@zendeskgarden/svg-icons/src/16/bot-sparkle-fill.svg?react';
import CopyStrokeIcon from '@zendeskgarden/svg-icons/src/16/copy-stroke.svg?react';
import EmailFillIcon from '@zendeskgarden/svg-icons/src/16/email-fill.svg?react';
import UserGroupFillIcon from '@zendeskgarden/svg-icons/src/16/user-group-fill.svg?react';
import NewWindowIcon from '@zendeskgarden/svg-icons/src/16/new-window-stroke.svg?react';

/**
 * Figma Scratch-pad-2026 — node 1102:132414
 * ("Selected version · Resolve customer questions faster")
 */
export const FIGMA_ESSENTIALS_HEADING = 'See what your trial can do for Swift Finance';
export const FIGMA_ESSENTIALS_SUBCOPY =
  'Follow the path from your first AI answer to your whole team resolving faster.';

/** Brand-aware essentials heading (falls back to the Figma default). */
export function getFigmaEssentialsHeading(brand) {
  if (!brand) return FIGMA_ESSENTIALS_HEADING;
  return `See what your trial can do for ${brand}`;
}

export const FIGMA_ENGAGEMENT_TASKS = [
  {
    id: 'sample-ticket',
    title: 'Try a sample ticket',
    description:
      'Reply to a sample customer question and see how a ticket keeps the whole conversation in one place.',
    descriptionDone:
      'The whole conversation is in one ticket, so you can reply without searching.',
    actions: [{ label: 'Reply to sample ticket', variant: 'primary' }],
  },
  {
    id: 'ai-agent',
    title: 'Ask your AI agent questions',
    description: 'Ask a customer question and see your AI agent answer it right away.',
    descriptionDone:
      'Your AI agent answers common questions right away, any time of day.',
    actions: [
      {
        label: 'Test your AI agent',
        icon: BotSparkleFillIcon,
        variant: 'primary',
      },
      {
        channel: 'web',
        label: 'Try on web',
        icon: CopyStrokeIcon,
        variant: 'basic',
        copyValue: 'http://trial.zendesk.com/ai-agent',
        copyKind: 'url',
      },
      {
        channel: 'email',
        label: 'Try on email',
        icon: CopyStrokeIcon,
        variant: 'basic',
        copyValue: 'support@acmebusiness.zendesk.com',
        copyKind: 'email',
      },
    ],
    actionsDone: [
      {
        label: 'Ask your AI agent questions',
        icon: BotSparkleFillIcon,
        variant: 'primary',
      },
      {
        channel: 'web',
        label: 'Try on web',
        icon: CopyStrokeIcon,
        variant: 'basic',
        copyValue: 'http://trial.zendesk.com/ai-agent',
        copyKind: 'url',
      },
      {
        channel: 'email',
        label: 'Try on email',
        icon: CopyStrokeIcon,
        variant: 'basic',
        copyValue: 'support@acmebusiness.zendesk.com',
        copyKind: 'email',
      },
    ],
  },
  {
    id: 'knowledge',
    title: 'Add to your knowledge base',
    description:
      'Add an article so your customers, AI agent, and team find answers faster.',
    descriptionDone:
      'Your articles are helping your customers, AI agent, and team find answers faster.',
    actions: [
      {
        label: 'Preview knowledge center',
        iconEnd: NewWindowIcon,
        variant: 'primary',
      },
      { label: 'Edit knowledge', variant: 'basic' },
    ],
    actionsDone: [
      {
        label: 'Preview help center',
        iconEnd: NewWindowIcon,
        variant: 'primary',
      },
      { label: 'Edit knowledge', variant: 'basic' },
    ],
  },
  {
    id: 'ticket',
    title: 'Try a real ticket',
    description:
      'Bring in a customer email and see how it becomes a ticket in one unified workspace.',
    descriptionDone:
      'Real customer emails are now organized in one unified workspace, ready to answer.',
    actions: [
      { label: 'Connect your email', icon: EmailFillIcon, variant: 'primary' },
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
    description: 'Invite your team members to jump in and try it for themselves.',
    descriptionDone: 'Your team members are in and trying it out.',
    actions: [
      { label: 'Invite team members', icon: UserGroupFillIcon, variant: 'primary' },
    ],
  },
];

/**
 * Engagement demos that skip the sample-ticket journey can start with the
 * first essential already done. V13 leaves this empty (does not pass
 * initialDone) so the check only lands after reply + Solved + Done morph.
 */
export const FIGMA_PRE_COMPLETED = ['sample-ticket'];
