import { forwardRef, useEffect, useRef, useState } from 'react';
import styled, { createGlobalStyle, css, keyframes } from 'styled-components';
import { LG, MD, SM, XL } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import SparkleFillIcon from '@zendeskgarden/svg-icons/src/16/sparkle-fill.svg?react';
import NewWindowStrokeIcon from '@zendeskgarden/svg-icons/src/16/new-window-stroke.svg?react';
import BotSparkleFillIcon from '@zendeskgarden/svg-icons/src/16/bot-sparkle-fill.svg?react';
import BookOpenFillIcon from '@zendeskgarden/svg-icons/src/16/book-open-fill.svg?react';
import EmailFillIcon from '@zendeskgarden/svg-icons/src/16/email-fill.svg?react';
import UserGroupFillIcon from '@zendeskgarden/svg-icons/src/16/user-group-fill.svg?react';
import CheckCircleFillIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import CircleStrokeIcon from '@zendeskgarden/svg-icons/src/16/circle-stroke.svg?react';
import CopyStrokeIcon from '@zendeskgarden/svg-icons/src/16/copy-stroke.svg?react';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
/* Right-hand "AI answers" lofi mockup (Figma 871:43026) — a self-contained
   flattened PNG of the product illustration that sits in the grouped card's
   kale-tinted preview pane. */
import launchpadIllustration from '../assets/v2-launchpad-illustration.png';
import {
  ReviewArticlesModal,
  AddKnowledgeModal,
  AskAgentModal,
  ConnectExternalEmailModal,
  InviteTeamModal,
  CompletionModal,
  RecommendationModal,
} from '../components/ReviewModals';
import { PostTrialLaunchpadScreen } from '../components/LaunchpadMainContent';

const palette = PALETTE;

// Flora design tokens (pulled from the V2 Figma frame 871:42518 variables).
const flora = {
  defaultFg: '#2f3941', // fg/default
  descFg: '#68737d', // fg/subtle
  eyebrowFg: '#646864', // fg subtle eyebrow
  cardBorder: '#eae9e8', // border/🌸 subtle
  linkFg: '#406cc4', // fg/🌸 primary
  emphasis: '#2f3130', // button emphasis
  successFg: '#4b7d04', // bg/🌸 successEmphasis (check + progress)
  kaleBg: '#ecf9f9', // kale/100 (illustration pane)
  accent: '#8d59b1', // fg/🟡 accent (copilot sparkle)
  subtleBg: '#f8f9f9', // bg/subtle
};

// Open row — blue tint on the left fades to white on the right (pairs with inset accent).
const openRowBg =
  'linear-gradient(to right, #f4f5fc 0%, rgba(244, 245, 252, 0.72) 32%, rgba(255, 255, 255, 0.94) 62%, #ffffff 100%)';

// Done task background — green tint bleeds from the right; left stays white/transparent.
const doneRowBg =
  'linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 28%, rgba(240, 243, 227, 0.18) 58%, rgba(175, 214, 133, 0.22) 100%)';
const doneRowBgOpen =
  'linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 22%, rgba(240, 243, 227, 0.18) 52%, rgba(175, 214, 133, 0.22) 100%)';

const SECTION_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
const DONE_WIPE_EASING = 'cubic-bezier(0.33, 0, 0.2, 1)';
const ACCORDION_MS = 360;
const DONE_WIPE_MS = 720;
const MARK_DONE_ADVANCE_MS = 1000;

/* Accordion row shell — no row hover; header controls + action CTAs keep hover. */
const AccordionInteractionStyles = createGlobalStyle`
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v2-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v2-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }
`;

/* Wipe from the right edge — soft opacity ramp keeps it from feeling abrupt. */
const doneGradientWipe = keyframes`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;

/* Open-row blue exits toward the left as the green done wipe replaces it. */
const openBlueWipeOut = keyframes`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`;

const actionsReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const checkPopIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const ContentArea = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${palette.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

/* --------------------------------- Header --------------------------------- */

const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`;

/* ---------------------------- Admin copilot row --------------------------- */

const CopilotBlock = styled.section`
  margin-bottom: 40px;
`;

const CopilotHeading = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

const CopilotSparkle = styled(SparkleFillIcon)`
  width: 18px;
  height: 18px;
  color: ${flora.accent};
  flex-shrink: 0;
`;

const QuickPromptRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const QuickPromptChip = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${flora.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  /* Cursor-following purple glow, revealed on hover (defaults to pill center). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(141, 89, 177, 0.32),
      rgba(169, 192, 240, 0.16) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  &:hover {
    background: rgba(100, 104, 100, 0.14);
  }

  &:hover::before {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;

function GlowChip({ children }) {
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--glow-x', `${x}%`);
    event.currentTarget.style.setProperty('--glow-y', `${y}%`);
  };

  return (
    <QuickPromptChip type="button" onMouseMove={handleMouseMove}>
      {children}
    </QuickPromptChip>
  );
}

/* Purple copilot CTA (Figma 881:3267) — solid accent fill with the same
   cursor-following glow hover as the admin-copilot quick prompts. */
const PurpleGlowButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${palette.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(255, 255, 255, 0.32),
      rgba(169, 192, 240, 0.22) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;

function GlowPurpleButton({ children, icon: Icon, ...props }) {
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--glow-x', `${x}%`);
    event.currentTarget.style.setProperty('--glow-y', `${y}%`);
  };

  return (
    <PurpleGlowButton type="button" onMouseMove={handleMouseMove} {...props}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </PurpleGlowButton>
  );
}

/* --------------------------- Essentials section --------------------------- */

const SectionHeaderRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`;

const SectionHeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

const ProgressWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`;

const ProgressTrack = styled.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${flora.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ProgressLabel = styled(SM)`
  && {
    margin: 0;
    color: ${flora.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`;

/* ------------------------------- Grouped card ----------------------------- */

const GroupedCard = styled.div`
  display: flex;
  align-items: stretch;
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  background: ${palette.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const TaskList = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 62%;
  min-width: 0;
`;

/* Accordion item — four states from Figma 881:3402:
   closed-not done | closed-done | open-not done | open-done */
const AccordionItem = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  padding: 20px;
  background: transparent;

  /* Done — green gradient (wipes in over the open blue layer). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: ${({ $open }) => ($open ? doneRowBgOpen : doneRowBg)};
    clip-path: inset(0 0 0 100%);
    opacity: ${({ $done, $wiping }) => ($done && !$wiping ? 1 : 0)};
    pointer-events: none;
  }

  ${({ $wiping }) =>
    $wiping &&
    css`
      &::before {
        opacity: 1;
        animation: ${doneGradientWipe} ${DONE_WIPE_MS}ms ${DONE_WIPE_EASING} forwards;
      }
    `}

  ${({ $done, $wiping }) =>
    $done &&
    !$wiping &&
    css`
      &::before {
        clip-path: inset(0 0 0 0);
      }
    `}

  /* Open — blue gradient + left accent (wipes out when marked done). */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    background: ${openRowBg};
    box-shadow:
      inset 3px 0 0 rgba(64, 108, 196, 0.42),
      inset 0 1px 0 rgba(255, 255, 255, 0.85),
      inset 0 -1px 0 rgba(64, 108, 196, 0.1);
    clip-path: inset(0 0 0 0);
    opacity: 0;
    pointer-events: none;
  }

  ${({ $open, $done, $wiping }) =>
    $open &&
    !$done &&
    !$wiping &&
    css`
      &::after {
        opacity: 1;
        clip-path: inset(0 0 0 0);
      }
    `}

  ${({ $open, $wiping }) =>
    $open &&
    $wiping &&
    css`
      &::after {
        opacity: 1;
        animation: ${openBlueWipeOut} ${DONE_WIPE_MS}ms ${DONE_WIPE_EASING} forwards;
      }
    `}

  ${({ $open, $done, $wiping }) =>
    $open &&
    $done &&
    !$wiping &&
    css`
      &::after {
        opacity: 0;
        clip-path: inset(0 100% 0 0);
      }
    `}

  & > * {
    position: relative;
    z-index: 2;
  }

  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};

  & + & {
    border-top: 1px solid ${flora.cardBorder};
  }

  ${({ $open }) =>
    $open &&
    css`
      z-index: 1;
    `}

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      animation: none !important;
    }

    &::before {
      clip-path: inset(0 0 0 0);
    }

    &::after {
      clip-path: inset(0 100% 0 0);
      opacity: 0;
    }
  }
`;

const AccordionExpand = styled.div`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? '1fr' : '0fr')};
  transition: grid-template-rows ${ACCORDION_MS}ms ${SECTION_EASING};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const AccordionExpandInner = styled.div`
  overflow: hidden;
  min-height: 0;
`;

const AccordionActionsAnimated = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-top: 20px;
  animation: ${actionsReveal} ${ACCORDION_MS}ms ${SECTION_EASING} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ChevronWrap = styled.span`
  display: inline-flex;
  transition: transform ${ACCORDION_MS}ms ${SECTION_EASING};
  transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const AccordionHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  ${({ $interactive }) =>
    $interactive &&
    css`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`;

const AccordionHeaderText = styled.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
  pointer-events: none;
`;

const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ $done }) => ($done ? '2px' : '8px')};
  flex-shrink: 0;
`;

const MarkDoneControl = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${flora.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.0004px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${palette.grey[600]};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const DoneIndicator = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border-radius: 99px;
  animation: ${checkPopIn} 0.32s ${SECTION_EASING} both;

  svg {
    width: 16px;
    height: 16px;
    color: ${flora.successFg};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ChevronControl = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${palette.grey[600]};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const PillButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const PrimaryButton = styled(PillButton)`
  background: ${flora.emphasis};
  color: ${palette.white};
`;

// Plain/basic secondary action with optional trailing icon.
const BasicButton = styled(PillButton)`
  background: transparent;
  color: ${flora.emphasis};
`;

/* Outlined two-line share button (Figma 887:4199). */
const ShareEmailButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${palette.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${flora.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ShareEmailText = styled.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`;

const ShareEmailLabel = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${flora.emphasis};
  white-space: nowrap;
`;

const ShareEmailSublabel = styled.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${flora.eyebrowFg};
  white-space: nowrap;
`;

const actionButtonByVariant = {
  primary: PrimaryButton,
  basic: BasicButton,
};

function renderAccordionAction(action) {
  const actionProps = {
    'data-accordion-action': true,
    'data-variant': action.variant,
  };

  if (action.variant === 'purple-glow') {
    return (
      <GlowPurpleButton key={action.label} icon={action.icon} {...actionProps}>
        {action.label}
      </GlowPurpleButton>
    );
  }

  if (action.variant === 'share-email') {
    return (
      <ShareEmailButton key={action.label} type="button" onClick={action.onClick} {...actionProps}>
        <CopyStrokeIcon aria-hidden="true" />
        <ShareEmailText>
          <ShareEmailLabel>{action.label}</ShareEmailLabel>
          <ShareEmailSublabel>{action.sublabel}</ShareEmailSublabel>
        </ShareEmailText>
      </ShareEmailButton>
    );
  }

  const Btn = actionButtonByVariant[action.variant];
  if (!Btn) return null;

  const StartIcon = action.icon;
  const EndIcon = action.iconEnd;

  return (
    <Btn key={action.label} type="button" onClick={action.onClick} {...actionProps}>
      {StartIcon && <StartIcon aria-hidden="true" />}
      {action.label}
      {EndIcon && <EndIcon aria-hidden="true" />}
    </Btn>
  );
}

const TrialAccordionItem = forwardRef(function TrialAccordionItem(
  {
    open,
    done,
    wiping,
    hidden = false,
    title,
    description,
    actions = [],
    onToggle,
    onToggleDone,
  },
  ref,
) {
  const handleHeaderKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle();
    }
  };

  const handleControlKeyDown = (event, handler) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handler(event);
    }
  };

  const headerText = (
    <AccordionHeaderText data-accordion-chrome>
      <MD isBold style={{ margin: 0, color: flora.defaultFg }}>
        {title}
      </MD>
      <SM style={{ margin: 0, color: flora.descFg }}>{description}</SM>
    </AccordionHeaderText>
  );

  const chevronControl = (
    <ChevronControl
      data-accordion-control
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onKeyDown={(e) => handleControlKeyDown(e, () => onToggle())}
      aria-expanded={open}
      aria-label={open ? 'Collapse' : 'Expand'}
    >
      <ChevronWrap $open={open} aria-hidden="true">
        <ChevronDownIcon />
      </ChevronWrap>
    </ChevronControl>
  );

  const headerControls = (
    <HeaderControls $done={done} data-accordion-chrome>
      {open && !done && (
        <MarkDoneControl
          data-accordion-control
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            onToggleDone(e);
          }}
          onKeyDown={(e) => handleControlKeyDown(e, (event) => onToggleDone(event))}
          aria-label="Mark as done"
        >
          <CircleStrokeIcon aria-hidden="true" />
          Mark as done
        </MarkDoneControl>
      )}
      {done && (
        <DoneIndicator data-accordion-chrome aria-label="Done">
          <CheckCircleFillIcon aria-hidden="true" />
        </DoneIndicator>
      )}
      {chevronControl}
    </HeaderControls>
  );

  return (
    <AccordionItem
      ref={ref}
      data-v2-accordion-item
      $open={open}
      $done={done}
      $wiping={wiping}
      $hidden={hidden}
    >
      <AccordionHeaderRow
        data-accordion-chrome
        $interactive={!open}
        role={open ? undefined : 'button'}
        tabIndex={open ? undefined : 0}
        onClick={open ? undefined : onToggle}
        onKeyDown={open ? undefined : handleHeaderKeyDown}
        aria-expanded={open ? undefined : false}
      >
        {headerText}
        {headerControls}
      </AccordionHeaderRow>

      <AccordionExpand $open={open}>
        <AccordionExpandInner>
          {open && actions.length > 0 && (
            <AccordionActionsAnimated>
              {actions.map((action) => renderAccordionAction(action))}
            </AccordionActionsAnimated>
          )}
        </AccordionExpandInner>
      </AccordionExpand>
    </AccordionItem>
  );
});

const IllustrationPane = styled.div`
  flex: 0 0 38%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: ${flora.subtleBg};

  img {
    display: block;
    width: 100%;
    max-width: 360px;
    height: auto;
  }

  @media (max-width: 1024px) {
    flex: 1 1 auto;
    width: 100%;
    padding: 24px;

    img {
      max-width: 420px;
    }
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

const copilotPrompts = [
  'what can admin copilot do',
  'help me get started',
  'show me examples',
];

const tasks = [
  {
    id: 'ai-agent',
    title: 'Let AI take the easy ones',
    description: 'Ask your AI agent a few questions and see how it handles them.',
    actions: [
      { label: 'Ask AI agent questions', icon: BotSparkleFillIcon, variant: 'primary' },
    ],
  },
  {
    id: 'knowledge',
    title: 'Keep answers consistent',
    description:
      'Build your knowledge base so AI, your team, and customers all pull from one source.',
    actions: [
      { label: 'Add knowledge', icon: BookOpenFillIcon, variant: 'primary' },
      { label: 'Review knowledge', variant: 'basic' },
    ],
  },
  {
    id: 'copilot',
    title: 'Give everyone a copilot',
    description: 'Copilot guides agents through tickets and helps admins optimize.',
    actions: [
      { label: 'Chat with Admin copilot', icon: SparkleFillIcon, variant: 'purple-glow' },
      {
        label: 'See Agent copilot on a ticket',
        iconEnd: NewWindowStrokeIcon,
        variant: 'basic',
      },
    ],
  },
  {
    id: 'ticket',
    title: 'Try a real ticket',
    description: 'Bring in a customer email and see how it works in Zendesk.',
    actions: [
      { label: 'Connect external email', icon: EmailFillIcon, variant: 'primary' },
      {
        label: 'Share support email',
        sublabel: 'support@joescoffee.zendesk.com',
        variant: 'share-email',
      },
    ],
  },
  {
    id: 'team',
    title: 'Bring in your team',
    description: 'Invite your teammates to jump in and try it for themselves.',
    actions: [
      { label: 'Invite team', icon: UserGroupFillIcon, variant: 'primary' },
    ],
  },
];

const TOTAL_TASKS = tasks.length;

// Closed-done preview of task 1 — used by the welcome modal morph and FLIP flight.
export const V2_WELCOME_DONE_WIDTH = 720;

export function V2FirstTaskDoneCard() {
  const task = tasks[0];

  return (
    <TrialAccordionItem
      open={false}
      done
      wiping={false}
      title={task.title}
      description={task.description}
      actions={[]}
      onToggle={() => {}}
      onToggleDone={() => {}}
    />
  );
}

export function V2Launchpad({
  dropInKey = 0,
  topSectionReady = true,
  firstSlotRef,
  welcomeActive = false,
}) {
  const mountDropKeyRef = useRef(dropInKey);
  const showFirstTaskDone = dropInKey > mountDropKeyRef.current;

  const [selectedId, setSelectedId] = useState(tasks[0].id);
  const [completedMap, setCompletedMap] = useState({});
  const [wipingId, setWipingId] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const completedMapRef = useRef(completedMap);
  const advanceTimerRef = useRef(0);

  useEffect(() => {
    completedMapRef.current = completedMap;
  }, [completedMap]);

  useEffect(() => {
    return () => window.clearTimeout(advanceTimerRef.current);
  }, []);

  useEffect(() => {
    if (!wipingId) return undefined;
    const timer = window.setTimeout(() => setWipingId(null), DONE_WIPE_MS);
    return () => window.clearTimeout(timer);
  }, [wipingId]);

  useEffect(() => {
    if (!showFirstTaskDone || !topSectionReady) return;
    setCompletedMap((prev) => ({ ...prev, 'ai-agent': true }));
    setSelectedId('knowledge');
  }, [showFirstTaskDone, topSectionReady]);

  const toggle = (id) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  const handleMarkDone = (id, event) => {
    event.stopPropagation();

    if (completedMap[id]) {
      window.clearTimeout(advanceTimerRef.current);
      setWipingId(null);
      setCompletedMap((prev) => ({ ...prev, [id]: false }));
      return;
    }

    setWipingId(id);
    setCompletedMap((prev) => ({ ...prev, [id]: true }));

    window.clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = window.setTimeout(() => {
      const done = completedMapRef.current;
      const startIdx = tasks.findIndex((task) => task.id === id);
      const nextTasks = [...tasks.slice(startIdx + 1), ...tasks.slice(0, startIdx)];
      const next = nextTasks.find((task) => !done[task.id]);
      if (next) {
        setSelectedId(next.id);
      }
    }, MARK_DONE_ADVANCE_MS);
  };

  const completedCount = tasks.reduce((sum, task) => {
    if (task.id === 'ai-agent') {
      return sum + (showFirstTaskDone || completedMap['ai-agent'] ? 1 : 0);
    }
    return sum + (completedMap[task.id] ? 1 : 0);
  }, 0);

  const allDone = completedCount === TOTAL_TASKS;
  const [completionStage, setCompletionStage] = useState(null); // null | 'nice-work' | 'plans'
  const [showSkeleton, setShowSkeleton] = useState(false);
  const completionShownRef = useRef(false);

  useEffect(() => {
    if (allDone && !completionShownRef.current) {
      completionShownRef.current = true;
      setCompletionStage('nice-work');
    }
  }, [allDone]);

  const getTaskActions = (task) =>
    task.actions.map((action) => {
      if (task.id === 'ai-agent' && action.label === 'Ask AI agent questions') {
        return { ...action, onClick: () => setActiveModal('ask-agent') };
      }
      if (task.id === 'knowledge' && action.label === 'Add knowledge') {
        return { ...action, onClick: () => setActiveModal('add') };
      }
      if (task.id === 'knowledge' && action.label === 'Review knowledge') {
        return { ...action, onClick: () => setActiveModal('articles') };
      }
      if (task.id === 'ticket' && action.label === 'Connect external email') {
        return { ...action, onClick: () => setActiveModal('connect-email') };
      }
      if (task.id === 'team' && action.label === 'Invite team') {
        return { ...action, onClick: () => setActiveModal('invite-team') };
      }
      return action;
    });

  const renderTask = (task) => {
    const isFirst = task.id === 'ai-agent';

    if (isFirst && welcomeActive && !showFirstTaskDone) {
      return (
        <TrialAccordionItem
          key={task.id}
          open={selectedId === task.id}
          done={false}
          wiping={false}
          title={task.title}
          description={task.description}
          actions={getTaskActions(task)}
          onToggle={() => toggle(task.id)}
          onToggleDone={(e) => handleMarkDone(task.id, e)}
        />
      );
    }

    if (isFirst && showFirstTaskDone) {
      return (
        <TrialAccordionItem
          key={task.id}
          ref={firstSlotRef}
          hidden={!topSectionReady}
          open={false}
          done
          wiping={false}
          title={task.title}
          description={task.description}
          actions={getTaskActions(task)}
          onToggle={() => toggle(task.id)}
          onToggleDone={(e) => handleMarkDone(task.id, e)}
        />
      );
    }

    const isOpen = selectedId === task.id;
    const isDone = !!completedMap[task.id];

    return (
      <TrialAccordionItem
        key={task.id}
        open={isOpen}
        done={isDone}
        wiping={wipingId === task.id}
        title={task.title}
        description={task.description}
        actions={getTaskActions(task)}
        onToggle={() => toggle(task.id)}
        onToggleDone={(e) => handleMarkDone(task.id, e)}
      />
    );
  };

  if (showSkeleton) {
    return <PostTrialLaunchpadScreen />;
  }

  return (
    <ContentArea aria-label="Launchpad">
      <AccordionInteractionStyles />
      <PageHeader>
        <SM style={{ margin: 0, color: flora.eyebrowFg }}>Launchpad</SM>
        <XL tag="h1" style={{ margin: 0, fontSize: '26px', lineHeight: '32px', color: flora.defaultFg }}>
          Get to know Zendesk
        </XL>
      </PageHeader>

      <CopilotBlock>
        <CopilotHeading>
          <MD isBold style={{ margin: 0, color: flora.defaultFg }}>
            Get help from admin copilot
          </MD>
          <CopilotSparkle aria-hidden="true" />
        </CopilotHeading>
        <QuickPromptRow>
          {copilotPrompts.map((prompt) => (
            <GlowChip key={prompt}>{prompt}</GlowChip>
          ))}
        </QuickPromptRow>
      </CopilotBlock>

      <section>
        <SectionHeaderRow>
          <SectionHeaderLeft>
            <LG tag="h2" style={{ margin: 0, fontWeight: 600, color: flora.defaultFg }}>
              Set up your trial essentials
            </LG>
            <MD style={{ margin: 0, color: flora.descFg }}>
              These essentials help you get the most out of your trial from day one.
            </MD>
          </SectionHeaderLeft>
          <ProgressWrap>
            <ProgressLabel>
              {completedCount} of {TOTAL_TASKS} completed
            </ProgressLabel>
            <ProgressTrack>
              <ProgressFill style={{ width: `${(completedCount / TOTAL_TASKS) * 100}%` }} />
            </ProgressTrack>
          </ProgressWrap>
        </SectionHeaderRow>

        <GroupedCard>
          <TaskList data-v2-accordion>
            {tasks.map((task) => renderTask(task))}
          </TaskList>

          <IllustrationPane>
            <img src={launchpadIllustration} alt="" />
          </IllustrationPane>
        </GroupedCard>
      </section>

      {activeModal === 'articles' && (
        <ReviewArticlesModal
          includeCrawlerFirst
          onClose={() => setActiveModal(null)}
          onResolved={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'add' && (
        <AddKnowledgeModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'ask-agent' && (
        <AskAgentModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'connect-email' && (
        <ConnectExternalEmailModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'invite-team' && (
        <InviteTeamModal onClose={() => setActiveModal(null)} />
      )}

      {completionStage === 'nice-work' && (
        <CompletionModal
          onKeepGoing={() => setCompletionStage('plans')}
          onClose={() => setCompletionStage(null)}
        />
      )}

      {completionStage === 'plans' && (
        <RecommendationModal
          onNotNow={() => setShowSkeleton(true)}
          onClose={() => setCompletionStage(null)}
        />
      )}
    </ContentArea>
  );
}

export default V2Launchpad;
