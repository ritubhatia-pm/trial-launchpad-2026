import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import {
  Button,
  Field,
  IconButton,
  Input,
  Progress,
  Skeleton,
  Spinner,
  Tag,
} from '@zendesk-ui/react-components';
import ZendeskIcon from '@zendesk-ui/assets/icons/20px/logo-zendesk-fill.svg?react';
import BotSparkleIcon from '@zendesk-ui/assets/icons/20px/bot-sparkle-fill.svg?react';
import FileDocumentIcon from '@zendesk-ui/assets/icons/20px/file-document-stroke.svg?react';
import InboxIcon from '@zendesk-ui/assets/icons/20px/inbox-fill.svg?react';
import GearIcon from '@zendesk-ui/assets/icons/20px/gear-fill.svg?react';
import SparkleFillIcon from '@zendesk-ui/assets/icons/20px/sparkle-fill.svg?react';
import CircleCheckIcon from '@zendesk-ui/assets/icons/20px/circle-check-fill.svg?react';
import ChevronLeftIcon from '@zendesk-ui/assets/icons/20px/chevron-horizontal-fill.svg?react';
import {
  buildDomainProfile,
  RETAIL_DEMO_URL,
  RETAIL_SKILLS,
} from './domainProfile';
import { getStoryboardFrameFromSearch } from './storyboardFrames';
import { getTrialGoal, TRIAL_GOALS } from './trialGoals';
import { BrandSidePreview } from '../v12/BrandSidePreview';
import { tone, type } from './flora';

/** Demo signup may prefill a URL; empty = ask, don’t pretend we found one. */
const DEMO_SUGGESTED_URL = 'swiftfinance.io';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const scrimFadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const modalPopIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

/** Welcome entrance: the words travel into place, and the fade finishes first. */
const welcomeLift = keyframes`
  0% {
    opacity: 0;
    transform: translateY(16px);
  }
  55% {
    opacity: 1;
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const cascadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

/**
 * The action grows into place with the ready moment. Height stays collapsed
 * during the delay, so the page doesn't open an empty gap and then fill it.
 */
const buttonArrive = keyframes`
  from {
    grid-template-rows: 0fr;
    margin-top: 0;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
    margin-top: 24px;
    opacity: 1;
  }
`;

/** Blurred Launchpad behind the story — same pattern as v10 TrialWelcome. */
const ModalScrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom, 0px));
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow: hidden;
  animation: ${scrimFadeIn} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Page = styled.div`
  min-height: 100dvh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({ theme }) => tone(theme, 'canvas')};
  color: ${({ theme }) => tone(theme, 'titleFg')};
  position: relative;
  overflow: ${({ $scroll }) => ($scroll ? 'auto' : 'hidden')};
  font-family: ${({ theme }) => theme?.fonts?.system || 'system-ui, sans-serif'};

  /* The setup card grows as rows complete; pin it so the title doesn't drift. */
  ${({ $anchorTop, $modal }) =>
    $anchorTop &&
    !$modal &&
    css`
      justify-content: flex-start;
      padding-top: clamp(32px, 6vh, 72px);
    `}

  ${({ $modal }) =>
    $modal &&
    css`
      /* Stretch to content; never scroll. */
      min-height: 0;
      height: auto;
      justify-content: flex-start;
      width: min(480px, calc(100vw - 32px));
      max-height: calc(100dvh - 32px);
      margin: 0;
      padding: 16px 18px 18px;
      border-radius: 16px;
      box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
      overflow: hidden;
      animation: ${modalPopIn} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`;

/** The wash travels up from completely below the clip. Nothing fades in place. */
const glowEnter = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

/** Slow breathing once the glow has settled. */
const glowBreathe = keyframes`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`;

/** One brighter swell when setup finishes. */
const glowSwell = keyframes`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`;

/**
 * Clips the wash. The colored layer starts one full height below this edge,
 * so the screen is white until it travels up.
 */
const GlowClip = styled.div`
  position: ${({ $modal }) => ($modal ? 'absolute' : 'fixed')};
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: ${({ $modal }) => ($modal ? '42%' : '46vh')};
  min-height: ${({ $modal }) => ($modal ? '0' : '240px')};
  max-height: ${({ $modal }) => ($modal ? 'none' : '460px')};
  overflow: hidden;
  pointer-events: none;
  user-select: none;
`;

const GlowTravel = styled.div`
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  animation: ${glowEnter} 1.6s cubic-bezier(0.45, 0.05, 0.2, 1) 0.35s forwards;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    animation: none;
  }
`;

const GlowWash = styled.div`
  width: 100%;
  height: 100%;
  transform-origin: 50% 100%;
  background: linear-gradient(
    to top,
    rgba(168, 214, 112, 0.95) 0%,
    rgba(198, 232, 161, 0.62) 28%,
    rgba(232, 245, 214, 0.28) 58%,
    rgba(244, 245, 245, 0) 100%
  );
  animation: ${glowBreathe} 4.5s ease-in-out 1.95s infinite;

  &::after {
    content: '';
    position: absolute;
    inset: -30% 0 0;
    background: radial-gradient(
      ellipse 70% 100% at 50% 100%,
      rgba(168, 214, 112, 0.9) 0%,
      rgba(198, 232, 161, 0) 72%
    );
    transform-origin: 50% 100%;
    opacity: 0;
  }

  ${({ $swell }) =>
    $swell &&
    css`
      &::after {
        animation: ${glowSwell} 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;

function BottomGlow({ $modal, $swell }) {
  return (
    <GlowClip $modal={$modal} aria-hidden="true">
      <GlowTravel>
        <GlowWash $swell={$swell} />
      </GlowTravel>
    </GlowClip>
  );
}

const BrandMark = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  padding: 0 0 16px;
  flex-shrink: 0;

  svg {
    width: 32px;
    height: 32px;
  }
`;

/** Step progress pinned to the viewport edge. */
const SetupProgress = styled(Progress)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 5;
  margin: 0;

  &&,
  && > div,
  && > div > div {
    height: 4px;
    border-radius: 0;
  }

  && > div > div {
    transition: width 0.6s ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    && > div > div {
      transition: none;
    }
  }
`;

const BackButton = styled(IconButton)`
  position: absolute !important;
  z-index: 3;
  top: ${({ $modal }) => ($modal ? '12px' : '16px')};
  left: ${({ $modal }) => ($modal ? '12px' : '24px')};
`;

const VariationBar = styled.div`
  position: fixed;
  z-index: 6;
  top: 14px;
  right: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const VariationChoice = styled.button`
  margin: 0;
  padding: 4px 10px;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: ${({ theme }) => theme.borderRadii.full};
  background: ${({ theme, $on }) =>
    $on ? tone(theme, 'titleFg') : tone(theme, 'surface')};
  ${type.sm}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme, $on }) => ($on ? tone(theme, 'surface') : tone(theme, 'titleFg'))};
  cursor: pointer;
`;

function readHelpLayout() {
  if (typeof window === 'undefined') return 'same';
  return new URLSearchParams(window.location.search).get('helpLayout') === 'separate'
    ? 'separate'
    : 'same';
}

const Stage = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  /* Welcome column matches the reference: intro, field, and Continue share one width. */
  max-width: ${({ $modal, $wide, $welcome }) =>
    $modal ? '420px' : $wide ? '960px' : $welcome ? '520px' : '480px'};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: ${({ $welcome, $modal }) =>
    $welcome || $modal ? '0' : 'clamp(8px, 3vh, 24px)'};
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({ $welcome, $modal }) => ($welcome && $modal ? 1 : 'none')};
  min-height: ${({ $welcome, $modal }) => {
    if (!$welcome) return 'auto';
    return $modal ? '400px' : 'auto';
  }};
  animation: ${({ $welcome }) => ($welcome ? 'none' : fadeIn)} 0.45s
    cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const WelcomeScene = styled.div`
  position: relative;
  width: 100%;
  flex: ${({ $modal }) => ($modal ? 1 : 'none')};
  min-height: ${({ $modal }) => ($modal ? '400px' : 'auto')};
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

/** Static welcome stack — title holds size; form fades in beneath. */
const TeaserBlock = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: ${({ $left }) => ($left ? 'stretch' : 'center')};
  text-align: ${({ $left }) => ($left ? 'left' : 'center')};
  box-sizing: border-box;
  padding: ${({ $modal }) => ($modal ? '0' : '0 16px')};
  width: 100%;
  margin: 0 auto;
  gap: 0;

  > :first-child {
    animation: ${welcomeLift} 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }

  @media (prefers-reduced-motion: reduce) {
    > :first-child {
      animation: none;
    }
  }
`;

const TitleCluster = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const TeaserTitle = styled.h1`
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  ${type.h1}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;

  @media (max-width: 380px) {
    text-wrap: balance;
  }
`;

const TeaserSub = styled.p`
  margin: 16px 0 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({ $hide }) => ($hide ? '0' : '4.5em')};
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  transform: translateY(${({ $hide }) => ($hide ? '-6px' : '0')});
  animation: ${cascadeIn} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition:
    opacity 0.45s ease,
    max-height 0.55s ease,
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 420px) {
    white-space: normal;
    text-wrap: balance;
    max-width: 32ch;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

/** Wrapper owns the enter motion so it doesn't fight the spin's rotate transform. */
const TeaserSpinnerSlot = styled.div`
  margin-top: 18px;
  flex-shrink: 0;
  animation: ${cascadeIn} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Chat = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
  text-align: center;
`;

const WelcomeCopy = styled.p`
  margin: 16px 0 0;
  width: 100%;
  ${type.md}
  text-align: center;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const WebsiteForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  margin-top: 28px;
  text-align: left;

  label {
    justify-content: flex-start;
    text-align: left;
    width: 100%;
  }
`;

const Insight = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  text-align: left;
`;

const InsightLead = styled.p`
  margin: 8px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const InsightList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0 0 0 18px;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const InsightPoint = styled.li`
  margin: 0;
  padding: 0;

  strong {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    color: ${({ theme }) => tone(theme, 'titleFg')};
  }
`;

const InsightTitle = styled.h1`
  margin: 0;
  text-align: left;
  ${type.h1}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const InsightAsk = styled.p`
  margin: 8px 0 0;
  ${type.md}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  text-align: left;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const Followups = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
`;

const ExploreOption = styled.button`
  display: block;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: ${({ theme }) => theme.borderRadii.md};
  background: ${({ theme, $selected }) =>
    $selected ? tone(theme, 'emphasis') : tone(theme, 'surface')};
  ${type.md}
  text-align: left;
  cursor: pointer;
  color: ${({ theme, $selected }) =>
    $selected ? tone(theme, 'onEmphasis') : tone(theme, 'bodyFg')};

  strong {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    color: ${({ theme, $selected }) =>
      $selected ? tone(theme, 'onEmphasis') : tone(theme, 'titleFg')};
  }

  &:hover {
    border-color: ${({ theme }) => tone(theme, 'link')};
  }
`;

const COLLEGE_DOOR_OPTIONS = [
  {
    id: 'ai-support',
    title: 'Answer common questions instantly:',
    body: 'Give educators 24/7 answers about test setup, printable PDFs, reports, and white-labeled materials using your existing content.',
  },
  {
    id: 'help-centre',
    title: 'Build a self-service Help Centre:',
    body: 'Make helpful guides and answers easy to find.',
  },
  {
    id: 'conversations',
    title: 'Manage support conversations in one place:',
    body: 'Give your team the context to respond and follow up, so nothing gets missed.',
  },
];

const CtaRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 20px;
  width: 100%;
`;

const SkipAction = styled.button`
  align-self: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  ${type.md}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'titleFg')};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => tone(theme, 'link')};
    outline-offset: 4px;
  }
`;

const AssistantText = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: pretty;

  strong {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }
`;

const AssistantHint = styled.p`
  margin: 4px 0 0;
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const ChoiceRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`;

const Choice = styled.button`
  margin: 0;
  padding: 8px 12px;
  border: 0;
  border-radius: ${({ theme }) => theme.borderRadii.full};
  background: ${({ theme, $selected }) =>
    $selected ? tone(theme, 'emphasis') : tone(theme, 'recessed')};
  ${type.md}
  color: ${({ theme, $selected }) =>
    $selected ? tone(theme, 'onEmphasis') : tone(theme, 'titleFg')};
  cursor: pointer;
  text-align: left;

  &:hover {
    box-shadow: inset 0 0 0 1px ${({ theme }) => tone(theme, 'border')};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => tone(theme, 'link')};
    outline-offset: 2px;
  }
`;

const ReplyBubble = styled.p`
  align-self: center;
  max-width: 85%;
  margin: 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({ theme }) => tone(theme, 'recessed')};
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

/** Open stack — no card chrome around the generating/review beat. */
const StoryStack = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({ $modal }) => ($modal ? '0' : '0 16px')};
  text-align: center;
`;

const StoryTitle = styled.h1`
  margin: 0;
  ${type.h1}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;

  ${({ $pair }) =>
    $pair &&
    css`
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: center;
      width: max-content;
      max-width: calc(100vw - 48px);
      text-wrap: wrap;

      span {
        white-space: nowrap;
      }

      @media (max-width: 860px) {
        width: 100%;

        span {
          white-space: normal;
        }
      }
    `}
`;

const StoryBody = styled.p`
  margin: 8px auto 0;
  max-width: 100%;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({ $reserve }) => ($reserve ? 'hidden' : 'visible')};
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  /* Follows the ready header, so the button lands as the checks confirm. */
  ${({ $reveal }) =>
    $reveal &&
    css`
      display: grid;
      overflow: hidden;
      animation: ${buttonArrive} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;

      > * {
        min-height: 0;
        overflow: hidden;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    ${({ $reveal }) =>
      $reveal &&
      css`
        grid-template-rows: 1fr;
        opacity: 1;
      `}
  }
`;

/** Confirm / skip row — link on the left, primary on the right. */
const ActionFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  box-sizing: border-box;
`;

/** Review only: profile on the left, personalization status on the right. */
const ReviewColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  align-items: stretch;
  text-align: left;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Bone = styled(Skeleton)`
  display: block;
`;

function StatusSpinner({
  size = 16,
  color = 'foreground.primary',
  label = 'Loading',
  decorative = false,
}) {
  return (
    <Spinner
      size={`${size}px`}
      color={color}
      role={decorative ? undefined : 'status'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    />
  );
}

/* ---------- Business profile card (customizing beat) ---------- */

/**
 * One real-time story for the customizing beat (ms from setup start).
 * Order follows the dependency chain: site → company → knowledge → agent → ticket → views.
 */
const BUILD_TIMELINE = {
  snapshot: 2400,
  identity: 4200,
  /**
   * Retail sites pause here for the industry confirm. Late enough that the
   * site, name, and description have started, and before knowledge setup.
   */
  industry: 7400,
  about: 6000,
  knowledge: { start: 7200, artifacts: [9000, 10400, 11800], done: 12600 },
  agent: { start: 13200, artifacts: [16200, 17400], done: 18000 },
  ticket: { start: 18600, artifacts: [], done: 22200 },
  views: { start: 22800, artifacts: [], done: 25800 },
  /** A short breath after the last row, then the ready moment and the button. */
  review: 26400,
};

/** Confirmed retail adds starter skills between the agent and the sample ticket. */
const RETAIL_BUILD_TIMELINE = {
  ...BUILD_TIMELINE,
  skills: { start: 18600, artifacts: [19800, 20600, 21400], done: 22000 },
  ticket: { start: 22600, artifacts: [], done: 26200 },
  views: { start: 26800, artifacts: [], done: 29800 },
  review: 30400,
};

const buildTimelineFor = (retail) => (retail ? RETAIL_BUILD_TIMELINE : BUILD_TIMELINE);

/** Help Centre setup: read the site, then write articles, then the agent and a ticket. */
const HELP_CENTRE_TIMELINE = {
  crawl: { start: 200, artifacts: [700, 1200, 1700], done: 2100 },
  knowledge: { start: 2400, artifacts: [3000, 3600, 4200], done: 4600 },
  agent: { start: 5000, artifacts: [], done: 6400 },
  ticket: { start: 6800, artifacts: [], done: 8200 },
  review: 8800,
  brand: { wash: 400, logo: 1000, identity: 1600, blurb: 2400, tags: 3200 },
};

const BUILD_DONE_MS = Number.MAX_SAFE_INTEGER;

/**
 * Three fixed beats. The bar holds still on each screen and jumps once when the beat changes:
 * 1. Website entry — one third
 * 2. Customizing the trial, including the retail confirm — two thirds
 * 3. Here's what we know — full
 */
function setupProgress(step) {
  if (step === 'review') return 1;
  if (step === 'generating' || step === 'industry-confirm') return 2 / 3;
  return 1 / 3;
}

const scanSweep = keyframes`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`;

/** Holds the band visible through both passes, then fades it out. */
const scanFade = keyframes`
  0%,
  92% { opacity: 0.85; }
  100% { opacity: 0; }
`;

const BusinessCard = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({ $modal, $hero }) => ($hero ? '0' : $modal ? '16px' : '24px')};
  border: ${({ theme, $hero }) => ($hero ? 'none' : `1px solid ${tone(theme, 'border')}`)};
  border-radius: 12px;
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({ $flush }) => ($flush ? '0' : '24px')};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: ${({ $hero }) => ($hero ? '396px' : '0')};
`;

const SiteFrame = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => tone(theme, 'surface')};
`;

const SiteView = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({ theme }) => tone(theme, 'surface')};

  img {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: left top;
    opacity: ${({ $ready }) => ($ready ? 1 : 0)};
    transition: opacity 0.6s ease;
  }

  /* Scan band while the crawler reads the page. */
  &::after {
    z-index: 2;
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 32%;
    background: ${({ theme }) =>
      `linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${tone(theme, 'success')} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({ theme }) => `color-mix(in srgb, ${tone(theme, 'success')} 40%, transparent)`};
    filter: blur(0.4px);
    opacity: ${({ $scanning }) => ($scanning ? 0.85 : 0)};
    transition: opacity 0.4s ease;
    ${({ $scanning }) =>
      $scanning &&
      css`
        /* Two slower passes, then the band stays hidden. */
        animation:
          ${scanSweep} 2.1s ease-in-out 2 forwards,
          ${scanFade} 4.2s linear forwards;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`;

const SiteCaption = styled(Tag)`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
  display: ${({ $show }) => ($show ? 'inline-flex' : 'none')};
  max-width: calc(100% - 24px);
  background-color: ${({ theme }) => tone(theme, 'titleFg')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.16);
  transition: none;
`;

/** Holds the final layout; a bone covers it until the value is known. */
const RevealSlot = styled.div`
  position: relative;

  > :not([data-bone]) {
    opacity: ${({ $ready }) => ($ready ? 1 : 0)};
    transition: opacity 0.45s ease;
  }
`;

const SlotBone = styled(Bone)`
  position: absolute;
  left: 0;
  ${({ $fill }) =>
    $fill
      ? css`
          inset: 0;
          height: auto;
          border-radius: inherit;
        `
      : css`
          top: 50%;
          transform: translateY(-50%);
        `}
`;

const LogoSlot = styled(RevealSlot)`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(10, 13, 14, 0.18);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
`;

const BusinessLogo = styled.span`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme, $accent }) => $accent || tone(theme, 'emphasis')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  box-shadow: 0 4px 12px rgba(10, 13, 14, 0.12);
  ${type.xxl}
  font-weight: 600;

  img {
    width: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    height: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`;

const BusinessName = styled.h2`
  margin: 16px 0 0;
  ${type.xxl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const BusinessMeta = styled.p`
  margin: 4px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'labelFg')};
`;

/** Name sits on a plate, so the blur never smears the rest of the site. */
const HeroIdentity = styled.div`
  position: absolute;
  z-index: 3;
  right: 12px;
  bottom: 12px;
  left: 12px;
  padding: 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  ${BusinessName} {
    margin-top: 10px;
  }
`;

function BusinessHeader({
  profile,
  logoSrc,
  brandTheme,
  crawlSrc,
  t = BUILD_DONE_MS,
  snapshot = true,
  timeline = BUILD_TIMELINE,
  /** False after the industry confirm: the site was already scanned. */
  allowScan = true,
}) {
  const meta = [profile.host, profile.industry].filter(Boolean).join(' \u00b7 ');
  const host = profile.host || 'your website';
  const siteReady = t >= BUILD_TIMELINE.snapshot;
  const identityReady = t >= BUILD_TIMELINE.identity;
  const setupComplete = t >= timeline.review;
  const caption = !siteReady
    ? `Opening ${host}`
    : !setupComplete
      ? 'Reading your website to personalize your trial'
      : null;

  const logo = (
    <BusinessLogo
      $accent={brandTheme?.accent}
      $logoScale={brandTheme?.logoScale ?? 1}
      aria-hidden="true"
    >
      {logoSrc ? <img src={logoSrc} alt="" /> : profile.logoInitial}
    </BusinessLogo>
  );

  const identity = (
    <>
      {snapshot ? (
        <LogoSlot $ready={identityReady}>
          {logo}
          {identityReady ? null : <SlotBone data-bone $fill aria-hidden="true" />}
        </LogoSlot>
      ) : (
        logo
      )}

      <RevealSlot $ready={identityReady}>
        <BusinessName>{profile.brand}</BusinessName>
        {identityReady ? null : (
          <SlotBone data-bone aria-hidden="true" style={{ height: 16, width: '48%', marginTop: 8 }} />
        )}
      </RevealSlot>
      {meta ? (
        <RevealSlot $ready={identityReady}>
          <BusinessMeta>{meta}</BusinessMeta>
          {identityReady ? null : (
            <SlotBone data-bone aria-hidden="true" style={{ height: 10, width: '70%', marginTop: 2 }} />
          )}
        </RevealSlot>
      ) : null}
    </>
  );

  if (!snapshot) return identity;

  return (
    <SiteFrame>
      <SiteView $ready={siteReady} $scanning={allowScan && siteReady && !setupComplete}>
        {!siteReady || !crawlSrc ? (
          <Bone style={{ position: 'absolute', inset: 0, height: 'auto', borderRadius: 0 }} />
        ) : null}
        {crawlSrc ? <img src={crawlSrc} alt={`${host} homepage`} /> : null}
        <SiteCaption size="medium" $show={Boolean(caption)} aria-live="polite">
          {caption}
        </SiteCaption>
      </SiteView>
      <HeroIdentity>{identity}</HeroIdentity>
    </SiteFrame>
  );
}

/**
 * Completion moment, in order: header check + ring, row checks re-confirm top to
 * bottom, one sheen across the panel, the panel ring settles. `--ack` / `--sheen`
 * carry theme colors into the keyframes.
 */
const panelAck = keyframes`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  30% { box-shadow: 0 12px 32px rgba(10, 13, 14, 0.1), 0 0 0 5px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 14px transparent; }
`;

const panelSheen = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`;

const checkPop = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`;

const checkConfirm = keyframes`
  0% { transform: scale(1); }
  40% { transform: scale(1.28); }
  100% { transform: scale(1); }
`;

const readyPing = keyframes`
  0% { opacity: 0.7; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.4); }
`;

const headerSwap = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`;

const PersonalPanel = styled.div`
  --ack: ${({ theme }) => tone(theme, 'successBorder')};
  --sheen: ${({ theme }) => tone(theme, 'successSoft')};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: ${({ $standalone }) => ($standalone ? '0' : '24px')};
  padding: 16px;
  border-radius: 12px;
  background: ${({ theme, $standalone }) =>
    $standalone ? tone(theme, 'surface') : tone(theme, 'recessed')};
  border: 1px solid ${({ theme, $standalone }) =>
    $standalone ? tone(theme, 'border') : 'transparent'};
  box-shadow: ${({ $standalone }) =>
    $standalone ? '0 8px 24px rgba(10, 13, 14, 0.06)' : 'none'};
  text-align: left;
  ${({ $standalone }) =>
    $standalone &&
    css`
      height: 100%;
      display: flex;
      flex-direction: column;
    `}
  ${({ $complete }) =>
    $complete &&
    css`
      animation: ${panelAck} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 25%,
          var(--sheen) 50%,
          transparent 75%
        );
        opacity: 0.7;
        mix-blend-mode: multiply;
        transform: translateX(-100%);
        animation: ${panelSheen} 1.1s cubic-bezier(0.45, 0, 0.2, 1) 0.45s both;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;

/** Header check on completion, with one ring that spreads out and fades. */
const ReadyMark = styled.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: ${checkPop} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({ theme }) => tone(theme, 'success')};
    opacity: 0;
    animation: ${readyPing} 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: ${({ theme }) => tone(theme, 'titleFg')};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({ theme, $complete }) => tone(theme, $complete ? 'success' : 'setup')};
  }
`;

const HeaderSwap = styled.span`
  display: contents;

  > * {
    animation: ${headerSwap} 0.35s ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;

const DoneCheck = styled.span`
  display: inline-flex;
  animation: ${checkPop} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({ $confirmDelay }) =>
    $confirmDelay !== undefined &&
    css`
      animation: ${checkConfirm} 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${$confirmDelay}ms both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const PanelTitle = styled.h3`
  margin: 0;
  flex: 1;
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const PanelCount = styled.span`
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'labelFg')};
  font-variant-numeric: tabular-nums;
`;

const PersonalList = styled.ul`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const PersonalRow = styled.li`
  display: grid;
  flex: 1;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 12px;
  /* Content stays centered in the stretched row; the check sits on the title line. */
  align-content: center;
  align-items: start;
  padding: ${({ theme }) => `${theme.space.base * 4}px`};
  border-radius: ${({ theme }) => theme.borderRadii.md};
  background: ${({ theme, $standalone }) =>
    $standalone ? tone(theme, 'recessed') : tone(theme, 'surface')};
  opacity: ${({ $state }) => ($state === 'pending' ? 0.55 : 1)};
  transition: opacity 0.4s ease;
`;

const RowBody = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const RowTitle = styled.span`
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  /* One line in every state, so rows never change height mid-sequence. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RowNote = styled.span`
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'labelFg')};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({ $hidden }) => ($hidden ? 'hidden' : 'visible')};
  ${({ $hidden }) =>
    !$hidden &&
    css`
      animation: ${cascadeIn} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** Status on the left: check when done, loader while working, ring while waiting. */
const RowMark = styled.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => tone(theme, 'success')};

  svg {
    width: 20px;
    height: 20px;
  }
`;

const RowPending = styled.span`
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({ theme }) => tone(theme, 'border')};
`;

const ArtifactList = styled.ul`
  display: grid;
  grid-template-columns: ${({ $columns }) =>
    $columns > 1 ? `repeat(${$columns}, minmax(0, 1fr))` : 'minmax(0, 1fr)'};
  justify-items: start;
  gap: ${({ theme }) => theme.space.xs};
  margin: ${({ theme }) => theme.space.sm} 0 0;
  padding: 0;
  list-style: none;
`;

const Artifact = styled.li`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: ${({ $block }) => ($block ? 'auto' : '32px')};
  padding: ${({ $block }) => ($block ? '8px 12px' : '6px 12px')};
  border-radius: ${({ $block }) => ($block ? '8px' : '99px')};
  text-align: left;
  ${({ $block }) =>
    $block &&
    css`
      width: 100%;
    `}
  border: 1px solid ${({ theme, $pending }) =>
    $pending ? 'transparent' : tone(theme, 'border')};
  background: ${({ theme, $pending }) =>
    $pending ? 'transparent' : tone(theme, 'surface')};
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  animation: ${({ $pending }) => ($pending ? 'none' : cascadeIn)} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({ $delay = 0 }) => `${$delay}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ArtifactLabel = styled.span`
  display: flex;
  flex-direction: ${({ $block }) => ($block ? 'column' : 'row')};
  gap: ${({ $block }) => ($block ? '2px' : '0')};
  visibility: ${({ $hidden }) => ($hidden ? 'hidden' : 'visible')};

  strong {
    font-weight: 600;
  }
`;

const ArtifactBone = styled(Bone)`
  position: absolute;
  inset: 0;
  height: auto;
  border-radius: inherit;
`;

const ArtifactMeta = styled.span`
  color: ${({ theme }) => tone(theme, 'labelFg')};
`;

/** What each setup moment produces, written from the customer's own data. */
function buildPersonalItems(profile, retail = false) {
  const brand = profile.brand || 'your business';
  const host = profile.host || 'your website';
  const agentName = profile.agentName || 'Your AI agent';
  const skills = retail
    ? [
        {
          id: 'skills',
          title: 'Retail skills',
          waiting: 'Automates your most common retail requests',
          loading: 'Creating starter retail skills\u2026',
          done: 'Retail skills to automate 35% of your contacts',
          artifacts: RETAIL_SKILLS.map((skill) => ({
            text: skill.replace(/[\u201c\u201d"]/g, ''),
          })),
        },
      ]
    : [];
  return [
    {
      id: 'knowledge',
      Icon: FileDocumentIcon,
      title: 'Knowledge base',
      waiting: `Starts after we read ${host}`,
      loading: `Adding ${host} to your knowledge base\u2026`,
      done: `${host} added as a knowledge source`,
      artifacts: [],
    },
    {
      id: 'agent',
      Icon: BotSparkleIcon,
      title: 'AI agent',
      waiting: 'Learns from your knowledge base',
      loading: `Training ${agentName}\u2026`,
      done: `${agentName} is ready to answer`,
      artifacts: [],
    },
    ...skills,
    {
      id: 'ticket',
      Icon: InboxIcon,
      title: 'First ticket',
      waiting: `Uses what your agent knows about ${brand}`,
      loading: `Writing a sample ${brand} ticket\u2026`,
      done: `A sample ticket from a ${brand} customer`,
      artifacts: [],
    },
    {
      id: 'views',
      Icon: GearIcon,
      title: 'Views & Custom fields',
      waiting: 'Set up after your first ticket',
      loading: `Setting up views and Custom fields for ${brand}\u2026`,
      done: `Views and Custom fields configured for ${brand}`,
      artifacts: [],
    },
  ];
}

/** Row state and how many artifacts have landed at time `t`. */
function itemProgress(id, count, t, timeline = BUILD_TIMELINE) {
  const timing = timeline[id];
  if (t >= timing.done) return { state: 'done', revealed: count };
  if (t < timing.start) return { state: 'pending', revealed: 0 };
  const revealed = timing.artifacts.filter((at) => t >= at).length;
  return { state: 'loading', revealed: Math.min(revealed, count) };
}

function PersonalizationPanel({
  profile,
  t = BUILD_DONE_MS,
  standalone = false,
  complete = false,
  retail = false,
}) {
  const timeline = buildTimelineFor(retail);
  const items = buildPersonalItems(profile, retail).map((item) => ({
    ...item,
    ...itemProgress(item.id, item.artifacts.length, t, timeline),
  }));
  const doneCount = items.filter((item) => item.state === 'done').length;
  return (
    <PersonalPanel $standalone={standalone} $complete={complete}>
      <PanelHeader $complete={complete}>
        {complete ? (
          <HeaderSwap key="ready">
            <ReadyMark>
              <CircleCheckIcon aria-hidden="true" />
            </ReadyMark>
            <PanelTitle>Your trial is ready</PanelTitle>
          </HeaderSwap>
        ) : (
          <>
            <SparkleFillIcon aria-hidden="true" />
            <PanelTitle>
              {profile.brand
                ? `Personalizing trial for ${profile.brand}`
                : 'Personalizing your trial'}
            </PanelTitle>
          </>
        )}
        <PanelCount aria-live="polite">
          {doneCount} of {items.length}
        </PanelCount>
      </PanelHeader>
      <PersonalList>
        {items.map((item, index) => {
          const { state, revealed } = item;
          return (
            <PersonalRow key={item.id} $state={state} $standalone={standalone}>
              <RowMark>
                {state === 'done' ? (
                  <DoneCheck
                    key={complete ? 'confirmed' : 'done'}
                    $confirmDelay={complete ? 180 + index * 110 : undefined}
                  >
                    <CircleCheckIcon aria-label="Done" />
                  </DoneCheck>
                ) : state === 'loading' ? (
                  <StatusSpinner size={16} label={item.loading} />
                ) : (
                  <RowPending aria-hidden="true" />
                )}
              </RowMark>
              <RowBody>
                <RowTitle>
                  {state === 'done'
                    ? item.done
                    : state === 'loading'
                      ? item.loading
                      : item.waiting}
                </RowTitle>
                {item.note ? (
                  <RowNote $hidden={state !== 'done'} aria-hidden={state !== 'done' ? true : undefined}>
                    {item.note}
                  </RowNote>
                ) : null}
                {item.artifacts.length ? (
                  <ArtifactList
                    $columns={
                      item.artifacts.some((a) => a.block) || item.artifacts.length !== 2
                        ? 1
                        : 2
                    }
                  >
                    {item.artifacts.map((a, ai) => {
                      const landed = ai < revealed;
                      return (
                        <Artifact
                          key={a.text}
                          $block={a.block}
                          $pending={!landed}
                          title={landed ? a.text : undefined}
                          aria-hidden={landed ? undefined : true}
                        >
                          <ArtifactLabel $block={a.block} $hidden={!landed}>
                            {a.block ? <strong>{a.text}</strong> : a.text}
                            {a.meta ? (
                              <ArtifactMeta>
                                {a.block ? a.meta : <> &middot; {a.meta}</>}
                              </ArtifactMeta>
                            ) : null}
                          </ArtifactLabel>
                          {landed ? null : <ArtifactBone aria-hidden="true" />}
                        </Artifact>
                      );
                    })}
                  </ArtifactList>
                ) : null}
              </RowBody>
            </PersonalRow>
          );
        })}
      </PersonalList>
    </PersonalPanel>
  );
}

const SameScreenColumn = styled.div`
  width: 100%;
  max-width: 520px;
  margin: 0 auto 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SetupBoard = styled.div`
  display: grid;
  grid-template-columns: ${({ $single }) =>
    $single ? 'minmax(0, 1fr)' : 'minmax(0, 1.08fr) minmax(0, 0.92fr)'};
  gap: 16px;
  width: 100%;
  align-items: stretch;
  text-align: left;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const SetupList = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: ${({ theme }) => tone(theme, 'surface')};
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: ${({ theme }) => theme.borderRadii.lg};
  overflow: hidden;
`;

const SetupRow = styled.div`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 12px;
  align-items: flex-start;
  padding: 16px 18px;
  border-top: 1px solid ${({ theme }) => tone(theme, 'border')};

  &:first-child {
    border-top: 0;
  }
`;

const SetupMark = styled.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 1px;
  color: ${({ theme }) => tone(theme, 'success')};

  svg {
    width: 20px;
    height: 20px;
  }
`;

const SetupPending = styled.span`
  width: 18px;
  height: 18px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({ theme }) => tone(theme, 'border')};
`;

const SetupCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

const SetupTitle = styled.p`
  margin: 0;
  ${type.md}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme, $pending }) =>
    tone(theme, $pending ? 'bodyFg' : 'titleFg')};
`;

const PageLinks = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const PageLink = styled.a`
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'link')};
  text-decoration: underline;
  text-underline-offset: 2px;
`;

const ArticleChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const ArticleChip = styled.span`
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadii.full};
  background: ${({ theme }) => tone(theme, 'recessed')};
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const TryTicket = styled.button`
  margin: 28px auto 0;
  padding: 10px 18px;
  border: 0;
  border-radius: ${({ theme }) => theme.borderRadii.full};
  background: ${({ theme }) => tone(theme, 'titleFg')};
  ${type.md}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'surface')};
  cursor: pointer;
`;

function helpCentreItems(profile) {
  const host = profile.host || 'your website';
  const pages = (profile.pages || [`https://${host}`]).slice(0, 3).map((url) => {
    const raw = String(url);
    return {
      text: raw.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      href: /^https?:\/\//i.test(raw) ? raw : `https://${raw}`,
    };
  });
  const articles = (profile.articles || []).slice(0, 3);
  return [
    {
      id: 'crawl',
      waiting: `Reading pages from ${host}`,
      loading: `Reading pages from ${host}`,
      done: `Read pages from ${host}`,
      pages,
    },
    {
      id: 'knowledge',
      waiting: 'Writing knowledge base articles',
      loading: 'Writing knowledge base articles',
      done: 'Wrote knowledge base articles',
      articles,
      more: (profile.articles || []).length > 3,
    },
    {
      id: 'agent',
      waiting: 'Building an AI agent that knows your business',
      loading: 'Building an AI agent that knows your business',
      done: 'Built an AI agent that knows your business',
    },
    {
      id: 'ticket',
      waiting: 'Creating a sample ticket',
      loading: 'Creating a sample ticket',
      done: 'Created a sample ticket',
    },
  ];
}

function HelpCentreSetup({
  profile,
  description,
  logoSrc,
  brandTheme,
  t,
  complete,
  onTry,
  checklistOnly = false,
}) {
  const items = helpCentreItems(profile).map((item) => ({
    ...item,
    ...itemProgress(
      item.id,
      (item.pages || item.articles || []).length,
      t,
      HELP_CENTRE_TIMELINE,
    ),
  }));
  const sideProfile = {
    ...profile,
    description: description || profile.description,
    tags: ['Fintech / Construction Lending', 'Finance', 'Financial institutions'],
  };

  return (
    <>
      <SetupBoard $single={checklistOnly}>
        <SetupList>
          {items.map((item) => {
            const label =
              item.state === 'done'
                ? item.done
                : item.state === 'loading'
                  ? item.loading
                  : item.waiting;
            return (
              <SetupRow key={item.id}>
                <SetupMark>
                  {item.state === 'done' ? (
                    <CircleCheckIcon aria-label="Done" />
                  ) : item.state === 'loading' ? (
                    <StatusSpinner size={16} label={item.loading} />
                  ) : (
                    <SetupPending aria-hidden="true" />
                  )}
                </SetupMark>
                <SetupCopy>
                  <SetupTitle $pending={item.state === 'pending'}>{label}</SetupTitle>
                  {item.pages && item.state !== 'pending' ? (
                    <PageLinks>
                      {item.pages.map((page, index) =>
                        index < item.revealed ? (
                          <li key={page.href}>
                            <PageLink
                              href={page.href}
                              onClick={(event) => event.preventDefault()}
                            >
                              {page.text}
                            </PageLink>
                          </li>
                        ) : null,
                      )}
                    </PageLinks>
                  ) : null}
                  {item.articles && item.state !== 'pending' ? (
                    <ArticleChips>
                      {item.articles.map((article, index) =>
                        index < item.revealed ? (
                          <ArticleChip key={article.title}>{article.title}</ArticleChip>
                        ) : null,
                      )}
                      {item.more && item.revealed >= item.articles.length ? (
                        <ArticleChip>and more</ArticleChip>
                      ) : null}
                    </ArticleChips>
                  ) : null}
                </SetupCopy>
              </SetupRow>
            );
          })}
        </SetupList>
        {checklistOnly ? null : (
          <BrandSidePreview
            profile={sideProfile}
            logoSrc={logoSrc}
            faviconSrc={logoSrc}
            brandTheme={brandTheme}
            variant="wash-tags"
            reveal={{
              wash: t >= HELP_CENTRE_TIMELINE.brand.wash,
              logo: t >= HELP_CENTRE_TIMELINE.brand.logo,
              identity: t >= HELP_CENTRE_TIMELINE.brand.identity,
              blurb: t >= HELP_CENTRE_TIMELINE.brand.blurb,
              tags: t >= HELP_CENTRE_TIMELINE.brand.tags,
            }}
          />
        )}
      </SetupBoard>
      {complete && !checklistOnly ? (
        <TryTicket type="button" onClick={onTry}>
          Preview my Help Centre
        </TryTicket>
      ) : null}
    </>
  );
}

const HELP_CENTRE_DRAFTS = [
  {
    title: 'How draw requests work',
    category: 'Draw requests',
    overview:
      'When you fund a project with Swift Finance, a draw request moves completed work into a payment. This article covers how to start a request, what to attach, and what happens after you submit.',
    body: `When you fund a project with Swift Finance, a draw request moves completed work into a payment.

Steps
• Open the loan and select New draw request.
• Add the amount for each budget line and attach invoices or lien waivers.
• Submit. Your lender is notified and an inspection is requested automatically.

Good to know
• You can save a draft and finish it later.
• You'll get an email at each step: inspection, review, and approval.`,
  },
  {
    title: 'Lender dashboard overview',
    category: 'Lender tools',
    overview:
      'The lender dashboard brings loans, draw requests, and inspections into one place. This article covers what you can review and how to follow a request through approval.',
    body: `The lender dashboard is where Swift Finance brings loans, draw requests, and inspections together.

What you can do
• See which draws are waiting on an inspection or a review.
• Open a loan to check the budget, documents, and people on it.
• Approve a draw once the inspection report is in.

Most reviews finish within one business day of the inspection report.`,
  },
  {
    title: 'Inspection scheduling FAQ',
    category: 'Inspections',
    overview:
      'Every draw request needs a site inspection before a lender can approve it. This article covers how inspections are booked and where to see the report.',
    body: `Every draw request needs a site inspection before your lender can approve it.

How it works
• Swift Finance requests an inspection as soon as you submit a draw.
• The inspector contacts the site contact on the loan to pick a time.
• Most inspections happen within 2–3 business days.

After the visit, the report is uploaded to the draw. You can see the status any time under Inspections.`,
  },
];

const DraftThread = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  text-align: left;
`;

const ArticleShell = styled.div`
  position: relative;
  padding: 28px 8px 8px;
  border-radius: ${({ theme }) => theme.borderRadii.lg};
  background: ${({ theme }) => tone(theme, 'setupSoft')};
`;

const ArticleKind = styled.span`
  position: absolute;
  top: 6px;
  left: 16px;
  ${type.sm}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'setupMuted')};
`;

const ArticleCard = styled.article`
  padding: 16px 16px 14px;
  border-radius: ${({ theme }) => theme.borderRadii.md};
  background: ${({ theme }) => tone(theme, 'surface')};
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
`;

const ArticleTitle = styled.p`
  margin: 0;
  ${type.md}
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: ${({ theme }) => theme.lineHeights.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const ArticleCategory = styled.p`
  margin: 4px 0 14px;
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const ArticleHeading = styled.p`
  margin: 0 0 4px;
  ${type.md}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const ArticleBody = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  white-space: pre-wrap;

  ${({ $clipped }) =>
    $clipped
      ? css`
          max-height: 5.6em;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(#000 40%, transparent);
          mask-image: linear-gradient(#000 40%, transparent);
        `
      : null}
`;

const FullPreview = styled.button`
  margin: 12px 0 0;
  padding: 0;
  border: 0;
  background: none;
  ${type.md}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'link')};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const ReactionRow = styled.div`
  display: flex;
  gap: 14px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const ReactionButton = styled.button`
  display: inline-flex;
  padding: 0;
  border: 0;
  background: none;
  color: ${({ theme, $on }) => tone(theme, $on ? 'titleFg' : 'bodyFg')};
  cursor: pointer;
`;

const NextPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`;

function ThumbIcon({ down = false }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <path
        d="M6.2 8.4V16H4.4A1.4 1.4 0 0 1 3 14.6v-4.8A1.4 1.4 0 0 1 4.4 8.4H6.2Zm1.2 7.6h6.1a1.6 1.6 0 0 0 1.56-1.26l1.05-4.2A1.4 1.4 0 0 0 14.75 8.8H11.2V5.4A1.4 1.4 0 0 0 9.8 4L7.4 8.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        transform={down ? 'rotate(180 10 10)' : undefined}
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <rect x="7" y="7" width="8.5" height="8.5" rx="1.4" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M5.2 12.5H4.6A1.6 1.6 0 0 1 3 10.9V4.6A1.6 1.6 0 0 1 4.6 3H11a1.6 1.6 0 0 1 1.6 1.6v.6"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function HelpCentreDrafts({
  turns,
  brand,
  host,
  threadRef,
  onToggle,
  onPublish,
  onExplore,
  onAnother,
  onGoLive,
  onReact,
}) {
  const total = HELP_CENTRE_DRAFTS.length;
  const publishedCount = turns.filter((turn) => turn.kind === 'published').length;
  const hasOpenDraft = turns.some((turn) => turn.kind === 'draft');
  const hasGoLive = turns.some((turn) => turn.kind === 'golive');
  const showFollowups = !hasOpenDraft && publishedCount > 0;

  return (
    <DraftThread ref={threadRef}>
      {turns.map((turn) => {
        if (turn.kind === 'golive') {
          return (
            <DraftThread key="golive">
              <AssistantText>
                <strong>Go-live checklist</strong>
              </AssistantText>
              <AssistantText>
                Publish any remaining drafts you want customers to see, turn your
                Help Centre on, and share the link with your team.
              </AssistantText>
            </DraftThread>
          );
        }
        const draft = HELP_CENTRE_DRAFTS[turn.index];
        const number = turn.index + 1;
        if (turn.kind === 'draft') {
          return (
            <DraftThread key={`draft-${turn.index}`}>
              <AssistantText>
                Here is article <strong>{number} of {total}</strong> drafted for{' '}
                <strong>{brand}</strong> on <strong>{host}</strong>. Expand the
                preview to read the full draft.
              </AssistantText>
              <AssistantText>
                Review the draft below. Approve and publish when it looks right —
                one publish completes this step. You can still review more drafts
                after that.
              </AssistantText>
              <ArticleShell>
                <ArticleKind>Article</ArticleKind>
                <ArticleCard>
                  <ArticleTitle>{draft.title}</ArticleTitle>
                  <ArticleCategory>{draft.category}</ArticleCategory>
                  <ArticleHeading>Overview</ArticleHeading>
                  <ArticleBody $clipped={!turn.expanded}>
                    {turn.expanded ? draft.body : draft.overview}
                  </ArticleBody>
                  <FullPreview type="button" onClick={() => onToggle(turn.index)}>
                    {turn.expanded ? 'Show less' : 'View full preview'}
                  </FullPreview>
                </ArticleCard>
              </ArticleShell>
              <Followups role="group" aria-label="What to do with this draft">
                <ExploreOption type="button" onClick={() => onPublish(turn.index)}>
                  <strong>Approve and publish</strong>
                </ExploreOption>
                <ExploreOption type="button" onClick={onExplore}>
                  <strong>Explore my Trial</strong>
                </ExploreOption>
              </Followups>
            </DraftThread>
          );
        }
        const latestPublished =
          turn.index === publishedCount - 1 && !hasOpenDraft;
        return (
          <DraftThread key={`published-${turn.index}`}>
            <AssistantText>
              <strong>{draft.title}</strong> is published on your Help center ({number}{' '}
              of {total}).
            </AssistantText>
            {latestPublished && publishedCount === 1 ? (
              <AssistantText>
                Preview Help center is complete — one published article is enough.
                Review another draft, or open the go-live checklist.
              </AssistantText>
            ) : null}
            {latestPublished && publishedCount > 1 && publishedCount < total ? (
              <AssistantText>
                {publishedCount} of {total} articles are published. Review another
                draft, or open the go-live checklist.
              </AssistantText>
            ) : null}
            {latestPublished && publishedCount === total ? (
              <AssistantText>
                All {total} drafts are published. Let&rsquo;s explore your Trial more.
              </AssistantText>
            ) : null}
            {latestPublished ? (
              <ReactionRow>
                <ReactionButton
                  type="button"
                  aria-label="Like this response"
                  aria-pressed={turn.reaction === 'up'}
                  $on={turn.reaction === 'up'}
                  onClick={() => onReact(turn.index, 'up')}
                >
                  <ThumbIcon />
                </ReactionButton>
                <ReactionButton
                  type="button"
                  aria-label="Dislike this response"
                  aria-pressed={turn.reaction === 'down'}
                  $on={turn.reaction === 'down'}
                  onClick={() => onReact(turn.index, 'down')}
                >
                  <ThumbIcon down />
                </ReactionButton>
                <ReactionButton type="button" aria-label="Copy this response" onClick={() => onReact(turn.index, 'copy')}>
                  <CopyIcon />
                </ReactionButton>
              </ReactionRow>
            ) : null}
          </DraftThread>
        );
      })}
      {showFollowups ? (
        <NextPills>
          {publishedCount < total ? (
            <Choice type="button" onClick={onAnother}>
              Show another article
            </Choice>
          ) : null}
          {hasGoLive ? null : (
            <Choice type="button" onClick={onGoLive}>
              Show go-live steps
            </Choice>
          )}
        </NextPills>
      ) : null}
    </DraftThread>
  );
}

function normalizeUrl(raw) {
  return String(raw)
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0];
}

/** Static title — soft word entrance only, no size morph. */
function WelcomeTitle({ firstName, id }) {
  return (
    <TeaserTitle id={id}>
      <span>Welcome to your trial{firstName ? ',' : ''}</span>
      {firstName ? <span>{firstName}</span> : null}
    </TeaserTitle>
  );
}

/**
 * Centered story onboarding in light Flora colors.
 * Pattern from reference screenshots; palette from prior v11.
 * @param {'fullscreen' | 'modal'} presentation — modal sits over blurred Launchpad (v11.1).
 */
export function OnboardingFlow({
  onComplete,
  presentation = 'fullscreen',
  /** `retail` prefills a retail demo site and exercises the industry fork. */
  flow = 'default',
  /** URL from signup / CRM. Empty/null → ask; set → “found this for you”. */
  suggestedWebsiteUrl,
}) {
  const isRetailFlow = flow === 'retail';
  const storyboard =
    typeof window !== 'undefined'
      ? getStoryboardFrameFromSearch(window.location.search)?.onboarding
      : null;
  const freeze = Boolean(storyboard);
  const resolvedSuggestedUrl =
    suggestedWebsiteUrl !== undefined
      ? suggestedWebsiteUrl
      : isRetailFlow
        ? RETAIL_DEMO_URL
        : DEMO_SUGGESTED_URL;
  const isModal = presentation === 'modal';
  const hasSuggestedUrl = Boolean(
    resolvedSuggestedUrl && normalizeUrl(resolvedSuggestedUrl),
  );
  const [step, setStep] = useState(storyboard?.step || 'welcome');
  // welcome | generating | industry-confirm (retail sites) | review
  const [showSubline, setShowSubline] = useState(
    freeze ? Boolean(storyboard?.showSubline) : false,
  );
  const [showWebsite, setShowWebsite] = useState(
    freeze ? Boolean(storyboard?.showWebsite) : true,
  );
  const [websiteUrl, setWebsiteUrl] = useState(() => {
    const host = normalizeUrl(
      hasSuggestedUrl ? resolvedSuggestedUrl : DEMO_SUGGESTED_URL,
    );
    return host ? `https://${host}` : '';
  });
  /** null | 'editing' | 'confirmed' | 'no-website' */
  const [domainChoice, setDomainChoice] = useState(null);
  const [selectedGoalId, setSelectedGoalId] = useState(null);
  const [helpLayout, setHelpLayout] = useState(readHelpLayout);
  const [articleTurns, setArticleTurns] = useState([]);
  const articleThreadRef = useRef(null);
  const [retailAccepted, setRetailAccepted] = useState(
    freeze && isRetailFlow && storyboard?.step === 'review' ? true : null,
  );
  /** Elapsed ms on the customizing beat; drives BUILD_TIMELINE. */
  const [buildMs, setBuildMs] = useState(
    typeof storyboard?.buildMs === 'number' ? storyboard.buildMs : 0,
  );
  /** Back from review holds the finished customizing screen instead of replaying it. */
  const [holdBuild, setHoldBuild] = useState(false);
  /** Where the customizing clock resumes from (0, or the industry pause). */
  const resumeFromRef = useRef(0);
  /**
   * The website scan plays once, on the first read. Confirming retail resumes
   * setup from that same read, so the sweep does not start over.
   */
  const [allowScan, setAllowScan] = useState(true);
  const welcomeIntroDone = useRef(freeze || Boolean(storyboard?.showWebsite));

  const profile = useMemo(() => {
    const host = normalizeUrl(websiteUrl);
    if (host) {
      const next = buildDomainProfile(host);
      // Retail entry forces the industry fork even if heuristics miss the host.
      if (isRetailFlow) return { ...next, isRetail: true, industry: 'Retail' };
      return next;
    }
    // No URL yet — keep welcome copy generic (don’t invent a brand).
    return {
      ...buildDomainProfile('example.com'),
      brand: '',
      userName: 'there',
      host: '',
      isRetail: isRetailFlow,
    };
  }, [websiteUrl, isRetailFlow]);
  const [description, setDescription] = useState(profile.description);
  const firstName = profile.userName === 'there' ? null : profile.userName;
  const retailSetup = Boolean(retailAccepted);
  const helpCentreSetup = selectedGoalId === 'help-centre';
  const helpLayoutSame = helpCentreSetup && helpLayout === 'same';
  const timeline = helpCentreSetup
    ? HELP_CENTRE_TIMELINE
    : buildTimelineFor(retailSetup);
  const brandTheme = profile.brandTheme;
  const crawlSrc = brandTheme?.useAssets ? brandTheme.cover : null;
  const logoSrc = brandTheme?.useAssets ? brandTheme.logo : null;

  useEffect(() => {
    const onPop = () => setHelpLayout(readHelpLayout());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const chooseHelpLayout = (next) => {
    const url = new URL(window.location.href);
    url.searchParams.set('helpLayout', next);
    window.history.replaceState(null, '', url);
    setHelpLayout(next);
  };

  // Live welcome opens on the title and the website form. Storyboard frames
  // still freeze the earlier title-only and loading beats.
  useEffect(() => {
    if (freeze) return undefined;
    if (step !== 'welcome') return undefined;
    welcomeIntroDone.current = true;
    setShowSubline(false);
    setShowWebsite(true);
    return undefined;
  }, [step, freeze]);

  // One clock for the whole customizing beat, then review. Retail confirmation
  // happens before this clock starts, so scanning begins only after the choice.
  useEffect(() => {
    if (freeze || holdBuild) return undefined;
    if (step !== 'generating') return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBuildMs(BUILD_DONE_MS);
      const t = window.setTimeout(() => setStep('review'), 600);
      return () => window.clearTimeout(t);
    }
    const startedAt = performance.now() - resumeFromRef.current;
    setBuildMs(resumeFromRef.current);
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setBuildMs(elapsed);
      if (elapsed >= timeline.review) {
        window.clearInterval(tick);
        setStep('review');
      }
    }, 100);
    return () => window.clearInterval(tick);
  }, [step, freeze, holdBuild, timeline]);

  const beginWorkspaceSetup = (fromMs = 0) => {
    resumeFromRef.current = fromMs;
    setHoldBuild(false);
    setBuildMs(fromMs);
    setAllowScan(fromMs === 0);
    setArticleTurns([]);
    setStep('generating');
  };

  const goBack = () => {
    if (step === 'review') {
      setHoldBuild(true);
      setBuildMs(BUILD_DONE_MS);
      setArticleTurns([]);
      setStep('generating');
      return;
    }
    if (step === 'achieve') {
      setDomainChoice(null);
      setStep('welcome');
      return;
    }
    if (step === 'generating' || step === 'industry-confirm') {
      setHoldBuild(false);
      setBuildMs(0);
      setRetailAccepted(null);
      setStep('welcome');
    }
  };

  const startGenerating = (goalId = selectedGoalId) => {
    const skippedSite = domainChoice === 'no-website';
    const host = skippedSite ? '' : normalizeUrl(websiteUrl);
    if (!skippedSite && !host) return;
    if (host) {
      setWebsiteUrl(host);
      setDescription(buildDomainProfile(host).description);
    }
    setSelectedGoalId(goalId);
    setRetailAccepted(null);
    if (host && profile.isRetail) {
      setBuildMs(0);
      setAllowScan(true);
      setStep('industry-confirm');
      return;
    }
    beginWorkspaceSetup();
  };

  const confirmDomain = (choice) => {
    if (choice === 'confirmed') {
      const host = normalizeUrl(websiteUrl);
      if (!host) {
        setDomainChoice('editing');
        return;
      }
      setWebsiteUrl(`https://${host}`);
    }
    setDomainChoice(choice);
    setStep('achieve');
  };

  const chooseGoal = (goalId) => {
    setSelectedGoalId(goalId);
    startGenerating(goalId);
  };

  const confirmRetail = () => {
    setRetailAccepted(true);
    beginWorkspaceSetup();
  };

  const skipRetailSetup = () => {
    setRetailAccepted(false);
    beginWorkspaceSetup();
  };

  const finishOnboarding = () => {
    onComplete?.({
      ...profile,
      description,
      retailAccepted,
      flow: retailAccepted ? 'retail' : 'default',
      goalId: selectedGoalId,
    });
  };

  const openHelpPreview = () => {
    setArticleTurns([{ kind: 'draft', index: 0, expanded: false }]);
  };

  const toggleDraft = (index) => {
    setArticleTurns((turns) =>
      turns.map((turn) =>
        turn.kind === 'draft' && turn.index === index
          ? { ...turn, expanded: !turn.expanded }
          : turn,
      ),
    );
  };

  const publishDraft = (index) => {
    setArticleTurns((turns) =>
      turns.map((turn) =>
        turn.kind === 'draft' && turn.index === index
          ? { kind: 'published', index }
          : turn,
      ),
    );
  };

  const showAnotherArticle = () => {
    setArticleTurns((turns) => {
      const published = turns.filter((turn) => turn.kind === 'published').length;
      if (published >= HELP_CENTRE_DRAFTS.length) return turns;
      if (turns.some((turn) => turn.kind === 'draft')) return turns;
      return [...turns, { kind: 'draft', index: published, expanded: false }];
    });
  };

  const showGoLiveSteps = () => {
    setArticleTurns((turns) =>
      turns.some((turn) => turn.kind === 'golive')
        ? turns
        : [...turns, { kind: 'golive' }],
    );
  };

  const reactToDraft = (index, reaction) => {
    setArticleTurns((turns) =>
      turns.map((turn) =>
        turn.kind === 'published' && turn.index === index
          ? { ...turn, reaction: turn.reaction === reaction ? null : reaction }
          : turn,
      ),
    );
  };

  useEffect(() => {
    if (!articleTurns.length) return undefined;
    articleThreadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return undefined;
  }, [articleTurns]);

  const goal = getTrialGoal(selectedGoalId);
  const domainSettled = domainChoice === 'confirmed' || domainChoice === 'no-website';

  const onWelcome = step === 'welcome';
  const onAchieve = step === 'achieve';
  const onIndustryFork = step === 'industry-confirm';
  const showSetupFeed = step === 'generating' || step === 'review';
  const buildT = step === 'review' ? BUILD_DONE_MS : buildMs;
  const progressPct = Math.round(setupProgress(step) * 100);
  const progressStep =
    step === 'industry-confirm'
      ? 'Industry'
      : step === 'generating'
        ? 'Customizing'
        : step === 'review'
          ? 'Review'
          : onAchieve
            ? 'Goal'
            : 'Website';
  const siteInputId = isModal ? 'v11-1-site' : 'v11-site';

  const flowUi = (
    <Page
      $modal={isModal}
      $scroll={(onAchieve || (helpCentreSetup && showSetupFeed)) && !isModal}
      $anchorTop={(showSetupFeed || onAchieve) && !isModal}
      role={isModal ? 'dialog' : undefined}
      aria-modal={isModal ? true : undefined}
      aria-labelledby={isModal ? 'v11-onboarding-title' : undefined}
    >
      <BottomGlow $modal={isModal} $swell={step === 'review'} />
      <SetupProgress
        value={progressPct}
        size="small"
        aria-label="Setup progress"
        aria-valuetext={`${progressStep}, ${progressPct}%`}
      />
      {step !== 'welcome' ? (
        <BackButton $modal={isModal} onClick={goBack} aria-label="Back" size="small">
          <ChevronLeftIcon />
        </BackButton>
      ) : null}
      {!isModal ? (
        <VariationBar role="group" aria-label="Help Centre setup variation">
          <VariationChoice
            type="button"
            $on={helpLayout === 'same'}
            aria-pressed={helpLayout === 'same'}
            onClick={() => chooseHelpLayout('same')}
          >
            Same screen
          </VariationChoice>
          <VariationChoice
            type="button"
            $on={helpLayout === 'separate'}
            aria-pressed={helpLayout === 'separate'}
            onClick={() => chooseHelpLayout('separate')}
          >
            Separate screen
          </VariationChoice>
        </VariationBar>
      ) : null}
      {/* Wordmark on later steps; during welcome it lives inside the centered teaser. */}
      {!onWelcome && !onAchieve && !(helpCentreSetup && showSetupFeed) ? (
        <BrandMark $modal={isModal}>
          <ZendeskIcon role="img" aria-label="Zendesk" />
        </BrandMark>
      ) : null}

      <Stage
        $welcome={
          onWelcome ||
          onAchieve ||
          onIndustryFork ||
          (helpLayoutSame && showSetupFeed)
        }
        $modal={isModal}
        $wide={!isModal && showSetupFeed}
        key={
          onAchieve || (helpLayoutSame && showSetupFeed)
            ? 'conversation'
            : step === 'generating' || step === 'review'
              ? 'build'
              : step
        }
      >
        {step === 'welcome' && (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $modal={isModal}>
              <BrandMark $modal={isModal}>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>
              {!showWebsite ? (
                <TitleCluster>
                  <WelcomeTitle
                    id="v11-onboarding-title"
                    firstName={firstName}
                  />
                  {showSubline ? (
                    <>
                      <TeaserSub>
                        {hasSuggestedUrl && profile.brand
                          ? `We\u2019ll customize your trial for ${profile.brand}.`
                          : 'We\u2019ll customize your trial with an agent and knowledge.'}
                      </TeaserSub>
                      <TeaserSpinnerSlot aria-hidden="true">
                        <Spinner size="22px" />
                      </TeaserSpinnerSlot>
                    </>
                  ) : null}
                </TitleCluster>
              ) : !domainSettled ? (
                <TitleCluster>
                  <WelcomeTitle id="v11-onboarding-title" firstName={firstName} />
                  <WelcomeCopy>
                    Add your website to personalize your 14-day free trial, with
                    every capability included and an AI agent, knowledge articles,
                    and sample tickets tailored to your business.
                  </WelcomeCopy>
                  <WebsiteForm
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (normalizeUrl(websiteUrl)) confirmDomain('confirmed');
                    }}
                  >
                    <Field>
                      <Field.Label htmlFor={siteInputId}>Enter your website</Field.Label>
                      <Input
                        id={siteInputId}
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="www.example.com"
                      />
                    </Field>
                    <CtaRow>
                      <Button
                        isPrimary
                        isStretched
                        type="submit"
                        disabled={!normalizeUrl(websiteUrl)}
                      >
                        Continue
                      </Button>
                      <SkipAction type="button" onClick={() => confirmDomain('no-website')}>
                        Continue without a website
                      </SkipAction>
                    </CtaRow>
                  </WebsiteForm>
                </TitleCluster>
              ) : null}
            </TeaserBlock>
          </WelcomeScene>
        )}

        {step === 'achieve' && (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $modal={isModal} $left>
              <BrandMark $modal={isModal}>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>
              <Insight>
                {domainChoice !== 'no-website' ? (
                  <>
                    <InsightTitle id="v11-onboarding-title">
                      Zendesk for CollegeDoors
                    </InsightTitle>
                    <InsightLead>
                      CollegeDoors supports institutes and educators with test
                      setup, reporting, and learning materials. Explore how
                      Zendesk can make that support easier:
                    </InsightLead>
                    <Followups role="group" aria-label="Ways to explore Zendesk">
                      {COLLEGE_DOOR_OPTIONS.map((item) => (
                        <ExploreOption
                          key={item.id}
                          type="button"
                          $selected={selectedGoalId === item.id}
                          aria-pressed={selectedGoalId === item.id}
                          onClick={() => chooseGoal(item.id)}
                        >
                          <strong>{item.title}</strong> {item.body}
                        </ExploreOption>
                      ))}
                      <ExploreOption type="button" onClick={(event) => event.preventDefault()}>
                        <strong>Explore more</strong>
                      </ExploreOption>
                    </Followups>
                  </>
                ) : (
                  <>
                    <InsightTitle id="v11-onboarding-title">
                      Zendesk
                    </InsightTitle>
                    <InsightAsk>What would you like to explore first?</InsightAsk>
                    <Followups role="group" aria-label="Suggested replies">
                      {TRIAL_GOALS.map((item) => (
                        <Choice
                          key={item.id}
                          type="button"
                          $selected={selectedGoalId === item.id}
                          aria-pressed={selectedGoalId === item.id}
                          onClick={() => chooseGoal(item.id)}
                        >
                          {item.label}
                        </Choice>
                      ))}
                    </Followups>
                  </>
                )}
              </Insight>
            </TeaserBlock>
          </WelcomeScene>
        )}

        {step === 'industry-confirm' && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal} $pair>
              <span>Based on your website, your business is in retail.</span>
              <span>Does this look right?</span>
            </StoryTitle>
            <StoryBody $modal={isModal}>
              We&rsquo;ll set you up with best-practice workflows for businesses in
              your industry.
            </StoryBody>
            <ActionFooter $modal={isModal}>
              <Button isLink onClick={skipRetailSetup}>
                No, skip retail setup
              </Button>
              <Button isPrimary onClick={confirmRetail}>
                Yes, that&rsquo;s correct
              </Button>
            </ActionFooter>
          </StoryStack>
        )}

        {(step === 'generating' || step === 'review') && helpLayoutSame ? (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $modal={isModal} $left>
              <BrandMark $modal={isModal}>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>
              <SameScreenColumn>
                <InsightTitle id="v11-onboarding-title">
                  Zendesk for CollegeDoors
                </InsightTitle>
                <InsightLead>
                  CollegeDoors supports institutes and educators with test
                  setup, reporting, and learning materials. Explore how Zendesk
                  can make that support easier:
                </InsightLead>
                <Followups role="group" aria-label="Ways to explore Zendesk">
                  {COLLEGE_DOOR_OPTIONS.filter((item) => item.id === selectedGoalId).map(
                    (item) => (
                      <ExploreOption
                        key={item.id}
                        type="button"
                        $selected
                        aria-pressed="true"
                        onClick={() => chooseGoal(item.id)}
                      >
                        <strong>{item.title}</strong> {item.body}
                      </ExploreOption>
                    ),
                  )}
                </Followups>
              </SameScreenColumn>
              <SameScreenColumn>
                <HelpCentreSetup
                  profile={profile}
                  description={description}
                  logoSrc={logoSrc}
                  brandTheme={brandTheme}
                  t={buildT}
                  complete={step === 'review'}
                  onTry={finishOnboarding}
                  checklistOnly
                />
                {step === 'review' ? (
                  <Followups role="group" aria-label="What to do next">
                    <ExploreOption
                      type="button"
                      $selected
                      aria-pressed="true"
                      onClick={openHelpPreview}
                    >
                      <strong>Preview my Help Centre</strong>
                    </ExploreOption>
                    {articleTurns.length ? null : (
                      <ExploreOption type="button" onClick={finishOnboarding}>
                        <strong>Explore my trial</strong>
                      </ExploreOption>
                    )}
                  </Followups>
                ) : null}
                {articleTurns.length ? (
                  <HelpCentreDrafts
                    turns={articleTurns}
                    brand={profile.brand || 'Swift Finance'}
                    host={profile.host || 'swiftfinance.io'}
                    threadRef={articleThreadRef}
                    onToggle={toggleDraft}
                    onPublish={publishDraft}
                    onExplore={finishOnboarding}
                    onAnother={showAnotherArticle}
                    onGoLive={showGoLiveSteps}
                    onReact={reactToDraft}
                  />
                ) : null}
              </SameScreenColumn>
            </TeaserBlock>
          </WelcomeScene>
        ) : null}

        {(step === 'generating' || step === 'review') &&
        helpCentreSetup &&
        helpLayout === 'separate' ? (
          <HelpCentreSetup
            profile={profile}
            description={description}
            logoSrc={logoSrc}
            brandTheme={brandTheme}
            t={buildT}
            complete={step === 'review'}
            onTry={finishOnboarding}
          />
        ) : null}

        {(step === 'generating' || step === 'review') && !helpCentreSetup && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal}>
              {step === 'generating'
                ? goal
                  ? `Setting up your trial for ${goal.label}`
                  : profile.brand
                    ? `Customizing your trial for ${profile.brand}`
                    : 'Customizing your trial'
                : goal
                  ? goal.readyTitle
                  : profile.brand
                    ? `Here\u2019s what we know about ${profile.brand}`
                    : 'Here\u2019s what we know about you'}
            </StoryTitle>
            {step === 'review' || !isModal ? (
              <StoryBody
                $modal={isModal}
                $reserve={step !== 'review'}
                aria-hidden={step !== 'review' ? true : undefined}
              >
                {goal
                  ? goal.readyBody
                  : retailAccepted
                    ? 'We\u2019ll use it next for retail skills, knowledge, and your AI agent.'
                    : 'We\u2019ll use it next for knowledge, tickets, and your AI agent.'}
              </StoryBody>
            ) : null}

            {!isModal ? (
              <ReviewColumns $stretch>
                <BusinessCard $modal={isModal} $flush $hero>
                  <BusinessHeader
                    profile={{ ...profile, description }}
                    logoSrc={logoSrc}
                    brandTheme={brandTheme}
                    crawlSrc={crawlSrc}
                    t={buildT}
                    timeline={timeline}
                    allowScan={allowScan}
                  />
                </BusinessCard>
                <PersonalizationPanel
                  profile={profile}
                  t={buildT}
                  standalone
                  complete={step === 'review'}
                  retail={retailSetup}
                />
              </ReviewColumns>
            ) : (
              <BusinessCard $modal={isModal}>
                <BusinessHeader
                  profile={{ ...profile, description }}
                  logoSrc={logoSrc}
                  brandTheme={brandTheme}
                  t={buildT}
                  snapshot={false}
                  timeline={timeline}
                  allowScan={allowScan}
                />
                <PersonalizationPanel
                  profile={profile}
                  t={buildT}
                  complete={step === 'review'}
                  retail={retailSetup}
                />
              </BusinessCard>
            )}

            {step === 'review' ? (
              <Actions
                $modal={isModal}
                $reveal
                style={{ width: 'min(100%, 448px)', margin: '24px auto 0' }}
              >
                <Button isPrimary isStretched onClick={finishOnboarding}>
                  {goal?.cta || 'Test your AI agent'}
                </Button>
              </Actions>
            ) : null}
          </StoryStack>
        )}
      </Stage>
    </Page>
  );

  if (isModal) {
    return createPortal(<ModalScrim>{flowUi}</ModalScrim>, document.body);
  }

  return flowUi;
}

export default OnboardingFlow;
