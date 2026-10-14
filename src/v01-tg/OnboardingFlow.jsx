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
} from '@zendesk-ui/react-components';
import ZendeskIcon from '@zendesk-ui/assets/icons/20px/logo-zendesk-fill.svg?react';
import BotSparkleIcon from '@zendesk-ui/assets/icons/20px/bot-sparkle-fill.svg?react';
import FileDocumentIcon from '@zendesk-ui/assets/icons/20px/file-document-stroke.svg?react';
import InboxIcon from '@zendesk-ui/assets/icons/20px/inbox-fill.svg?react';
import GearIcon from '@zendesk-ui/assets/icons/20px/gear-fill.svg?react';
import SparkleFillIcon from '@zendesk-ui/assets/icons/20px/sparkle-fill.svg?react';
import CircleCheckIcon from '@zendesk-ui/assets/icons/20px/circle-check-fill.svg?react';
import CheckIcon from '@zendesk-ui/assets/icons/20px/check-fill.svg?react';
import ChevronLeftIcon from '@zendesk-ui/assets/icons/20px/chevron-horizontal-fill.svg?react';
import {
  buildDomainProfile,
  RETAIL_DEMO_URL,
  RETAIL_SETUP_PHASES,
  RETAIL_SKILLS,
} from './domainProfile';
import { getStoryboardFrameFromSearch } from './storyboardFrames';
import { tone, type } from './flora';

/** Gap between ~30s setup phases (each phase carries its own `ms`). */
const PHASE_GAP_MS = 400;

const GOAL_PILLS = [
  'Scale customer support',
  'Improve agent productivity',
  'Improve response time',
  'I am not sure',
];

/** Demo signup may prefill a URL; empty = ask, don't pretend we found one. */
const DEMO_SUGGESTED_URL = 'swiftfinance.io';

/** Brief crawl pause before industry confirm (retail detection beat). */
const RETAIL_DETECT_MS = 2200;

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

/** Quiet word fade. A short rise, no blur, so the title settles instead of bouncing in. */
const wordRise = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.15em);
  }
  to {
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
  overflow: hidden;
  font-family: ${({ theme }) => theme?.fonts?.system || 'system-ui, sans-serif'};

  /* The setup card grows as rows complete; pin it so the title doesn't drift. */
  ${({ $anchorTop, $modal }) =>
    $anchorTop &&
    !$modal &&
    css`
      justify-content: flex-start;
      padding-top: clamp(40px, 10vh, 96px);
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

/**
 * Soft bottom radial glow — same execution as a large diffused orb at the
 * fold (peach reference), tinted in Zendesk mint green.
 */
const BottomGlow = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  z-index: 0;
  width: min(1600px, 220vw);
  height: min(720px, 70vh);
  transform: translateX(-50%);
  pointer-events: none;
  user-select: none;
  background: radial-gradient(
    ellipse 78% 95% at 50% 100%,
    rgba(198, 232, 161, 0.72) 0%,
    rgba(198, 232, 161, 0.42) 22%,
    rgba(232, 245, 214, 0.22) 45%,
    rgba(244, 245, 245, 0) 72%
  );

  ${({ $modal }) =>
    $modal &&
    css`
      width: min(720px, 180%);
      height: min(360px, 55%);
      background: radial-gradient(
        ellipse 80% 100% at 50% 100%,
        rgba(198, 232, 161, 0.65) 0%,
        rgba(198, 232, 161, 0.32) 28%,
        rgba(232, 245, 214, 0.14) 50%,
        rgba(255, 255, 255, 0) 72%
      );
    `}
`;

const BrandMark = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${({ theme }) => tone(theme, 'logoFg')};
  /* Flora 8px rhythm: tighter mark → title than prior 16px */
  padding: ${({ $modal }) => ($modal ? '0 0 12px' : '0 0 52px')};
  flex-shrink: 0;

  svg {
    width: 32px;
    height: 32px;
  }
`;

const BrandWord = styled.span`
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${({ theme }) => tone(theme, 'logoFg')};
`;

/** Thin step progress. Fills as the trial advances, including during setup. */
const SetupProgress = styled(Progress)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;

  && > * {
    transition: width 0.6s ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    && > * {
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

const Stage = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  /* Welcome stays narrow. Setup and review share the two-column width. */
  max-width: ${({ $modal, $wide }) =>
    $modal ? '420px' : $wide ? '960px' : '680px'};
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
  animation: ${fadeIn} 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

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
  align-items: center;
  text-align: center;
  box-sizing: border-box;
  padding: ${({ $modal }) => ($modal ? '0' : '0 16px')};
  width: 100%;
  margin: 0 auto;
  gap: 0;
`;

const TitleCluster = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const TeaserTitle = styled.h1`
  margin: 0;
  white-space: nowrap;
  /* Flora XXL page title (Garden-matched from TrialWelcome) */
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${({ theme }) => tone(theme, 'titleFg')};

  @media (max-width: 380px) {
    white-space: normal;
    text-wrap: balance;
  }
`;

const TitleWord = styled.span`
  display: inline-block;
  animation: ${wordRise} 0.45s ease-out both;
  animation-delay: ${({ $delay }) => `${$delay}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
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

/** Supporting line under the static title. */
const LeadLine = styled.p`
  margin: ${({ $show }) => ($show ? '8px 0 0' : '0')};
  max-width: 100%;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  text-align: center;
  text-wrap: balance;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  max-height: ${({ $show }) => ($show ? '6em' : '0')};
  overflow: hidden;
  transform: translateY(${({ $show }) => ($show ? '0' : '6px')});
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    max-height 0.5s ease,
    margin 0.4s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
    transform: none;
    max-height: ${({ $show }) => ($show ? '6em' : '0')};
  }
`;

const WebsiteEnter = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  /* Section break: title cluster → field (Flora 8×3) */
  margin-top: ${({ $show }) => ($show ? '24px' : '0')};
  pointer-events: ${({ $show }) => ($show ? 'auto' : 'none')};

  > * {
    opacity: 0;
    transform: translateY(12px);
  }

  ${({ $show }) =>
    $show &&
    css`
      > * {
        animation: ${cascadeIn} 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      > *:nth-child(1) {
        animation-delay: 0.05s;
      }
      > *:nth-child(2) {
        animation-delay: 0.14s;
      }
      > *:nth-child(3) {
        animation-delay: 0.22s;
      }
      > *:nth-child(4) {
        animation-delay: 0.3s;
      }
      > *:nth-child(5) {
        animation-delay: 0.38s;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    > * {
      opacity: ${({ $show }) => ($show ? 1 : 0)};
      transform: none;
      animation: none !important;
    }
  }
`;

/** Groups confirm + alternate so they share one decision zone. */
const DecisionBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: ${({ theme }) => theme.space.sm};
`;

const ManualAction = styled(Button)`
  && {
    align-self: center;
    height: auto;
    min-height: 0;
    margin-top: ${({ theme }) => theme.space.xs};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: ${({ theme }) => theme.lineHeights.sm};
  }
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
  ${type.xxl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;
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
  /* Arrives after the panel acknowledges completion. */
  ${({ $reveal }) =>
    $reveal &&
    css`
      animation: ${cascadeIn} 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.6s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const dotBounce = keyframes`
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-5px); opacity: 1; }
`;

const ThinkingWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 10px 0 4px;
  animation: ${cascadeIn} 0.3s ease both;
`;

const ThinkingDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #8b5cf6;
  animation: ${dotBounce} 1.1s ease-in-out infinite;
  animation-delay: ${({ $i }) => `${$i * 0.18}s`};
`;

const ReplyBubbleRow = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
  padding: 8px 0 4px;
  animation: ${cascadeIn} 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
`;

const ReplyBubbleInner = styled.div`
  max-width: 78%;
  padding: 8px 14px;
  border-radius: 18px 18px 4px 18px;
  background: ${({ theme }) => tone(theme, 'logoFg')};
  color: #fff;
  font-size: 14px;
  line-height: 20px;
  word-break: break-word;
`;

const AssistantMessage = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;
  animation: ${cascadeIn} 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const AssistantHi = styled.p`
  margin: 0;
  font-size: 18px;
  line-height: 26px;
  font-weight: 700;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const AssistantBody = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  text-wrap: balance;
`;

const AssistantHighlight = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: ${({ theme }) => tone(theme, 'labelFg')};
  font-style: italic;
`;

const IntroScene = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  animation: ${fadeIn} 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
`;

const IntroHeadline = styled.h1`
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 700;
  letter-spacing: -0.4px;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;
`;

const IntroSub = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  animation: ${cascadeIn} 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const IntroLogoMark = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: ${({ theme }) => tone(theme, 'logoFg')};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.14);
  animation: ${cascadeIn} 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both;

  svg {
    width: 40px;
    height: 40px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const UrlPreview = styled.div`
  font-size: 20px;
  line-height: 28px;
  font-weight: 400;
  letter-spacing: -0.3px;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const ConvBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0;
  text-align: left;
`;

const ConvSection = styled.div`
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  opacity: ${({ $show = true }) => ($show ? 1 : 0)};
  transform: translateY(${({ $show = true }) => ($show ? '0' : '12px')});
  pointer-events: ${({ $show = true }) => ($show ? 'auto' : 'none')};
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: ${({ $show = true }) => ($show ? 1 : 0)};
    transform: none;
  }
`;

const ConvLabel = styled.p`
  margin: 0;
  font-size: ${({ $prominent }) => ($prominent ? '24px' : '14px')};
  line-height: ${({ $prominent }) => ($prominent ? '32px' : '20px')};
  font-weight: ${({ $prominent }) => ($prominent ? '700' : '600')};
  letter-spacing: ${({ $prominent }) => ($prominent ? '-0.2px' : 'normal')};
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const GoalQuestion = styled.p`
  margin: 0 0 16px;
  font-size: 18px;
  line-height: 26px;
  font-weight: 600;
  letter-spacing: -0.18px;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;
`;

const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-top: 8px;
`;

const GoalPill = styled.button`
  all: unset;
  cursor: pointer;
  box-sizing: border-box;
  padding: 4px 10px;
  border-radius: 99px;
  border: 1.5px solid
    ${({ theme, $selected }) =>
      $selected ? tone(theme, 'logoFg') : tone(theme, 'border')};
  background: ${({ theme, $selected }) =>
    $selected ? tone(theme, 'setupSoft') : tone(theme, 'surface')};
  color: ${({ theme, $selected }) =>
    $selected ? tone(theme, 'titleFg') : tone(theme, 'bodyFg')};
  font-size: 12px;
  line-height: 16px;
  font-weight: ${({ $selected }) => ($selected ? '600' : '400')};
  transition:
    background 0.18s ease,
    border-color 0.18s ease,
    color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => tone(theme, 'logoFg')};
    background: ${({ theme }) => tone(theme, 'setupSoft')};
    color: ${({ theme }) => tone(theme, 'titleFg')};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => tone(theme, 'logoFg')};
    outline-offset: 2px;
  }
`;

const GoalDivider = styled.p`
  margin: 16px 0 8px;
  font-size: 13px;
  line-height: 18px;
  color: ${({ theme }) => tone(theme, 'labelFg')};
  text-align: center;
`;

const ChatInputWrap = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  margin-top: 3px;
  padding: 10px 10px 10px 16px;
  border-radius: 24px;
  background: ${({ theme }) => tone(theme, 'recessed')};
  border: 1.5px solid ${({ theme }) => tone(theme, 'border')};
  transition: border-color 0.18s ease, background 0.18s ease;

  &:focus-within {
    border-color: ${({ theme }) => tone(theme, 'border')};
    background: ${({ theme }) => tone(theme, 'surface')};
  }
`;

const GoalTextarea = styled.textarea`
  all: unset;
  box-sizing: border-box;
  flex: 1;
  min-height: 24px;
  max-height: 120px;
  font-size: 14px;
  line-height: 22px;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  resize: none;
  overflow-y: auto;
  word-break: break-word;

  &::placeholder {
    color: ${({ theme }) => tone(theme, 'labelFg')};
  }
`;

const ChatSendButton = styled.button`
  all: unset;
  cursor: pointer;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ theme, $active }) => $active ? tone(theme, 'logoFg') : tone(theme, 'border')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.18s ease;

  svg {
    width: 14px;
    height: 14px;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => tone(theme, 'logoFg')};
    outline-offset: 2px;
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

const DetectPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 24px auto 0;
  padding: 4px 12px;
  border-radius: 99px;
  background: ${({ theme }) => tone(theme, 'successSoft')};
  border: 1px solid ${({ theme }) => tone(theme, 'successBorder')};
  color: ${({ theme }) => tone(theme, 'success')};
  ${type.sm}
  font-weight: 600;
`;

const RetailSkillList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
`;

const RetailSkillItem = styled.li`
  ${type.sm}
  font-style: italic;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const RetailProgress = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
`;

const RetailProgressItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'success')};

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 2px;
  }

  strong {
    font-weight: 700;
    color: ${({ theme }) => tone(theme, 'titleFg')};
  }
`;

/** Shared bottom slot for in-progress activity and completion statuses. */
const StatusSlot = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 16px;
`;

const KnowledgeCard = styled.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  background: ${({ theme }) => tone(theme, 'surface')};
  margin-top: ${({ $flush, $afterFeed }) =>
    $flush ? '0' : $afterFeed ? '16px' : '24px'};
  text-align: left;
`;

/** Review only: profile on the left, personalization status on the right. */
const ReviewColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  margin-top: 24px;
  align-items: ${({ $stretch }) => ($stretch ? 'stretch' : 'start')};
  text-align: left;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ReviewStatus = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

const Bone = styled(Skeleton)`
  display: block;
`;

const ProfileShell = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: ${({ theme }) => tone(theme, 'surface')};
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-align: left;
`;

const Handshake = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ZendeskMark = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: ${({ theme }) => tone(theme, 'logoFg')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;
  }
`;

const PairX = styled.span`
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'labelFg')};
`;

const CustomerMark = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme, $accent }) => $accent || tone(theme, 'emphasis')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  ${type.md}
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(47, 57, 65, 0.08);
  flex-shrink: 0;

  img {
    width: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    height: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }
`;

const BrandName = styled.span`
  margin-left: 4px;
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  min-width: 0;
`;

const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const LightLabel = styled.p`
  margin: 0;
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const DescText = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const CrawlPanel = styled.div`
  position: relative;
  height: ${({ $modal }) => ($modal ? '140px' : '200px')};
  background: #eef2f4;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }
`;

const CrawlCaption = styled.div`
  position: absolute;
  left: 12px;
  bottom: 12px;
  z-index: 2;
  width: fit-content;
  max-width: calc(100% - 24px);
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(23, 26, 28, 0.78);
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  ${type.sm}
  font-weight: 600;
`;

/** Skeleton panel that fades in over the site preview after the image lands. */
const CrawlSkeletonCard = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  bottom: 16px;
  width: ${({ $modal }) => ($modal ? '42%' : '38%')};
  min-width: 120px;
  max-width: 220px;
  z-index: 1;
  box-sizing: border-box;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  transform: translateY(${({ $show }) => ($show ? '0' : '10px')})
    scale(${({ $show }) => ($show ? 1 : 0.97)});
  pointer-events: none;
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`;

const CrawlSkeletonBlock = styled(Bone)`
  border-radius: 4px;
  ${({ $tint }) =>
    $tint === 'soft'
      ? css`
          background: #eef2ff;
          animation: none;
        `
      : $tint === 'accent'
        ? css`
            background: #c7d2fe;
            animation: none;
          `
        : null}
`;

/**
 * Progressive setup moments — loading line first, then settles into a value card.
 * Pattern: active status (plain) → completed card → next status appears below.
 */
const SETUP_MOMENTS = [
  {
    id: 'agent',
    loading: 'Setting up answers for common questions',
    title: 'Reduced wait time for common questions',
    sub: 'Your AI agent is ready to answer common questions',
    Icon: BotSparkleIcon,
  },
  {
    id: 'knowledge',
    loading: 'Building knowledge from your website',
    title: 'Support powered by your trusted knowledge',
    subForHost: (host) => `We created 3 articles based on ${host}`,
    Icon: FileDocumentIcon,
  },
  {
    id: 'tools',
    loading: 'Switching on AI-assisted tools to boost efficiency',
    title: 'First ticket customized for your business',
    sub: 'Sample conversation ready to explore',
    Icon: InboxIcon,
  },
];

const SetupFeed = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: ${({ $flush }) => ($flush ? '0' : '24px 0 0')};
  text-align: left;
`;

const SetupDoneCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => tone(theme, 'setupBorder')};
  background: ${({ theme }) => tone(theme, 'surface')};
  animation: ${cascadeIn} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SetupIconWrap = styled.span`
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${({ theme }) => tone(theme, 'setupSoft')};
  color: ${({ theme }) => tone(theme, 'titleFg')};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const SetupCopy = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const SetupTitle = styled.span`
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const SetupSub = styled.span`
  ${type.sm}
  font-weight: 400;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

/** Active moment — plain status row; loader sits in the icon column so text lines up with cards. */
const SetupLoadingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  min-height: 32px;
  padding: 0 16px;
  color: ${({ theme }) => tone(theme, 'setupMuted')};
  animation: ${cascadeIn} 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SetupLoaderSlot = styled.span`
  flex-shrink: 0;
  width: 32px;
  display: inline-flex;
  justify-content: center;
`;

const SetupLoadingText = styled.span`
  ${type.md}
  font-weight: 400;
  color: ${({ theme }) => tone(theme, 'setupMuted')};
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

function SetupMomentsFeed({
  host,
  completedCount,
  loadingIndex,
  modal = false,
  flush = false,
}) {
  const moments = SETUP_MOMENTS;
  const done = moments.slice(0, completedCount);
  const loading = loadingIndex != null ? moments[loadingIndex] : null;

  return (
    <SetupFeed
      $modal={modal}
      $flush={flush}
      aria-label="What we're setting up"
      aria-live="polite"
    >
      {done.map((moment) => {
        const Icon = moment.Icon;
        const sub = moment.subForHost ? moment.subForHost(host) : moment.sub;
        return (
          <SetupDoneCard key={moment.id} $modal={modal}>
            <SetupIconWrap $modal={modal} aria-hidden="true">
              <Icon />
            </SetupIconWrap>
            <SetupCopy>
              <SetupTitle $modal={modal}>{moment.title}</SetupTitle>
              <SetupSub $modal={modal}>{sub}</SetupSub>
            </SetupCopy>
          </SetupDoneCard>
        );
      })}
      {loading ? (
        <SetupLoadingRow key={`loading-${loading.id}`}>
          <SetupLoaderSlot>
            <StatusSpinner size={16} label={loading.loading} />
          </SetupLoaderSlot>
          <SetupLoadingText $modal={modal}>{loading.loading}</SetupLoadingText>
        </SetupLoadingRow>
      ) : null}
    </SetupFeed>
  );
}

/* ---------- Business profile card (customizing beat) ---------- */

/**
 * One real-time story for the customizing beat (ms from setup start).
 * Order follows the dependency chain: site → company → knowledge → agent → ticket.
 */
const BUILD_TIMELINE = {
  snapshot: 1600,
  identity: 2800,
  about: 4000,
  knowledge: { start: 4800, artifacts: [6000, 7000], done: 8000 },
  agent: { start: 8400, artifacts: [10000, 11000], done: 12000 },
  ticket: { start: 12400, artifacts: [], done: 14800 },
  views: { start: 15000, artifacts: [], done: 17800 },
  review: 20000,
};

const BUILD_DONE_MS = Number.MAX_SAFE_INTEGER;

/**
 * 0–1 across three beats:
 * 1. Welcome and website — holds at one third
 * 2. Generating — fills from one third toward full as setup runs
 * 3. Done — full
 */
function setupProgress(step, buildMs = 0) {
  if (step === 'review') return 1;
  if (step === 'generating') {
    const ratio = Math.min(1, Math.max(0, buildMs / BUILD_TIMELINE.review));
    return 1 / 3 + (2 / 3) * ratio;
  }
  if (step === 'detecting' || step === 'industry-confirm') return 1 / 4;
  return 1 / 8;
}

const scanSweep = keyframes`
  from { transform: translateY(-100%); }
  to { transform: translateY(260%); }
`;

const BusinessCard = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: ${({ $modal }) => ($modal ? '16px' : '24px')};
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 12px;
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({ $flush }) => ($flush ? '0' : '24px')};
  overflow: hidden;
`;

const SiteFrame = styled.div`
  margin: -24px -24px 0;
  border-bottom: 1px solid ${({ theme }) => tone(theme, 'border')};
  background: #f8f9f9;
`;

const SiteView = styled.div`
  position: relative;
  /* Sized so the profile column matches the personalization column. */
  height: 165px;
  overflow: hidden;
  background: #eef2f4;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${({ $zoom }) => $zoom || 'center top'};
    opacity: ${({ $ready }) => ($ready ? 1 : 0)};
    transition: opacity 0.6s ease;
  }

  /* Scan band while the crawler reads the page. */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 40%;
    background: linear-gradient(
      180deg,
      rgba(91, 91, 214, 0) 0%,
      rgba(91, 91, 214, 0.14) 100%
    );
    border-bottom: 1px solid ${({ theme }) => tone(theme, 'setupBorder')};
    opacity: ${({ $scanning }) => ($scanning ? 1 : 0)};
    transition: opacity 0.4s ease;
    animation: ${scanSweep} 1.8s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      display: none;
    }
  }
`;

const SiteCaption = styled.span`
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  background: ${({ theme }) => tone(theme, 'surface')};
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.08);
  ${type.sm}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  transition: opacity 0.4s ease;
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
  margin-top: -32px;
  border-radius: 16px;
  box-shadow: 0 0 0 3px ${({ theme }) => tone(theme, 'surface')};
  background: ${({ theme }) => tone(theme, 'surface')};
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
  ${({ $celebrate }) =>
    $celebrate &&
    css`
      animation: ${joyBounce} 1.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) 0.3s both;
    `}

  img {
    width: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    height: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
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

const BlurbSlot = styled.div`
  position: relative;
  margin-top: 16px;
`;

const BusinessBlurb = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  /* Text stays in the layout while loading so the card doesn't grow. */
  visibility: ${({ $hidden }) => ($hidden ? 'hidden' : 'visible')};
`;

const BlurbBones = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const SourceNote = styled.p`
  margin: 12px 0 0;
  ${type.sm}
  font-style: italic;
  color: ${({ theme }) => tone(theme, 'labelFg')};
  visibility: ${({ $hidden }) => ($hidden ? 'hidden' : 'visible')};
`;

function BusinessHeader({
  profile,
  logoSrc,
  brandTheme,
  crawlSrc,
  t = BUILD_DONE_MS,
  snapshot = true,
  celebrate = false,
}) {
  const meta = [profile.host, profile.industry].filter(Boolean).join(' · ');
  const host = profile.host || 'your website';
  const siteReady = t >= BUILD_TIMELINE.snapshot;
  const identityReady = t >= BUILD_TIMELINE.identity;
  const aboutReady = t >= BUILD_TIMELINE.about;
  const caption = !siteReady
    ? `Opening ${host}`
    : !aboutReady
      ? 'Reading your public pages'
      : null;

  const logo = (
    <BusinessLogo
      $accent={brandTheme?.accent}
      $logoScale={brandTheme?.logoScale ?? 1}
      $celebrate={celebrate}
      aria-hidden="true"
    >
      {logoSrc ? <img src={logoSrc} alt="" /> : profile.logoInitial}
    </BusinessLogo>
  );

  return (
    <>
      {snapshot ? (
        <SiteFrame>
          <SiteView
            $ready={siteReady}
            $scanning={siteReady && !aboutReady}
            $zoom={brandTheme?.coverZoom || 'center top'}
          >
            {!siteReady || !crawlSrc ? (
              <Bone style={{ position: 'absolute', inset: 0, height: 'auto', borderRadius: 0 }} />
            ) : null}
            {crawlSrc ? <img src={crawlSrc} alt={`${host} homepage`} /> : null}
            <SiteCaption $show={Boolean(caption)} aria-live="polite">
              {caption ? (
                <>
                  <StatusSpinner size={12} decorative />
                  {caption}
                </>
              ) : null}
            </SiteCaption>
          </SiteView>
        </SiteFrame>
      ) : null}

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
      <BlurbSlot>
        <BusinessBlurb $hidden={!aboutReady}>{profile.description}</BusinessBlurb>
        {aboutReady ? null : (
          <BlurbBones aria-hidden="true">
            <Bone style={{ height: 10, width: '100%' }} />
            <Bone style={{ height: 10, width: '96%' }} />
            <Bone style={{ height: 10, width: '90%' }} />
            <Bone style={{ height: 10, width: '58%' }} />
          </BlurbBones>
        )}
      </BlurbSlot>
      <SourceNote $hidden={!aboutReady}>AI-generated content from website.</SourceNote>
    </>
  );
}

/** One soft success ring when setup finishes. `--ack` carries the theme color into the keyframes. */
const joyBounce = keyframes`
  0%   { transform: scale(1) rotate(0deg) translateY(0); }
  10%  { transform: scale(1.3) rotate(-12deg) translateY(-8px); }
  22%  { transform: scale(1.35) rotate(14deg) translateY(-14px); }
  34%  { transform: scale(1.2) rotate(-10deg) translateY(-6px); }
  46%  { transform: scale(1.28) rotate(11deg) translateY(-10px); }
  58%  { transform: scale(1.12) rotate(-7deg) translateY(-4px); }
  70%  { transform: scale(1.18) rotate(8deg) translateY(-6px); }
  82%  { transform: scale(1.06) rotate(-3deg) translateY(-2px); }
  92%  { transform: scale(1.08) rotate(3deg) translateY(-1px); }
  100% { transform: scale(1) rotate(0deg) translateY(0); }
`;

const panelAck = keyframes`
  0% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 0 var(--ack); }
  35% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 4px var(--ack); }
  100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06), 0 0 0 8px transparent; }
`;

const checkPop = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 1; transform: scale(1); }
`;

const headerSwap = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`;

const PersonalPanel = styled.div`
  --ack: ${({ theme }) => tone(theme, 'successBorder')};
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
  ${({ $complete }) =>
    $complete &&
    css`
      animation: ${panelAck} 1.4s ease-out 0.2s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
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
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const PersonalRow = styled.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 12px;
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
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.xs};
  margin: ${({ theme }) => theme.space.sm} 0 0;
  padding: 0;
  list-style: none;
`;

const Artifact = styled.li`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  padding: ${({ $block }) => ($block ? '8px 12px' : '4px 8px')};
  border-radius: ${({ $block }) => ($block ? '8px' : '99px')};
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
function buildPersonalItems(profile) {
  const brand = profile.brand || 'your business';
  const host = profile.host || 'your website';
  const agentName = profile.agentName || 'Your AI agent';
  const articles = (profile.articles || []).map((a) => a.title);
  return [
    {
      id: 'knowledge',
      Icon: FileDocumentIcon,
      title: 'Knowledge base',
      waiting: `Starts after we read ${host}`,
      loading: `Drafting articles from ${host}…`,
      done: `${articles.length} articles drafted from ${host}`,
      artifacts: articles.map((t) => ({ text: t })),
    },
    {
      id: 'agent',
      Icon: BotSparkleIcon,
      title: 'AI agent',
      waiting: 'Learns from your knowledge base',
      loading: `Setting up ${profile.brand || agentName} AI Agent…`,
      done: `Setting up ${profile.brand || agentName} AI Agent`,
      artifacts: (profile.suggestedQuestions || []).map((q) => ({ text: q })),
    },
    {
      id: 'ticket',
      Icon: InboxIcon,
      title: 'First ticket',
      waiting: `Uses what your agent knows about ${brand}`,
      loading: `Writing a sample ${brand} ticket…`,
      done: `A sample ticket from a ${brand} customer`,
      artifacts: profile.ticketSubject
        ? [
            {
              text: profile.ticketSubject,
              meta: (profile.ticketFrom || '').replace(/^From\s+/i, ''),
              block: true,
            },
          ]
        : [],
    },
    {
      id: 'views',
      Icon: GearIcon,
      title: 'Views & Custom fields',
      waiting: 'Set up after your first ticket',
      loading: `Setting up views and custom fields for ${brand}…`,
      done: `Views and custom fields configured for ${brand}`,
      artifacts: [],
    },
  ];
}

/** Row state and how many artifacts have landed at time `t`. */
function itemProgress(id, count, t) {
  const timing = BUILD_TIMELINE[id];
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
}) {
  const items = buildPersonalItems(profile).map((item) => ({
    ...item,
    ...itemProgress(item.id, item.artifacts.length, t),
  }));
  const doneCount = items.filter((item) => item.state === 'done').length;
  return (
    <PersonalPanel $standalone={standalone} $complete={complete}>
      <PanelHeader $complete={complete}>
        {complete ? (
          <HeaderSwap key="ready">
            <CircleCheckIcon aria-hidden="true" />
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
        {items.map((item) => {
          const { state, revealed } = item;
          return (
            <PersonalRow key={item.id} $state={state} $standalone={standalone}>
              <RowMark>
                {state === 'done' ? (
                  <DoneCheck>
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
              </RowBody>
            </PersonalRow>
          );
        })}
      </PersonalList>
    </PersonalPanel>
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
  const text = firstName
    ? `Welcome to your trial, ${firstName}`
    : 'Welcome to your trial';
  const words = text.split(' ');

  return (
    <TeaserTitle id={id}>
      {words.map((word, i) => (
        <TitleWord key={`${word}-${i}`} $delay={i * 40}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </TitleWord>
      ))}
    </TeaserTitle>
  );
}

function HandshakeRow({ profile, logoSrc, brandTheme, modal = false }) {
  return (
    <Handshake $modal={modal}>
      <ZendeskMark $modal={modal} aria-hidden="true">
        <ZendeskIcon />
      </ZendeskMark>
      <PairX $modal={modal} aria-hidden="true">
        ×
      </PairX>
      <CustomerMark
        $modal={modal}
        $accent={brandTheme?.accent}
        $logoScale={brandTheme?.logoScale ?? 1}
        aria-hidden="true"
      >
        {logoSrc ? <img src={logoSrc} alt="" /> : profile.logoInitial}
      </CustomerMark>
      <BrandName $modal={modal}>{profile.brand}</BrandName>
    </Handshake>
  );
}

function ProfilePreview({
  profile,
  description,
  factsReady,
  showCrawl,
  showCrawlSkeleton,
  crawlSrc,
  crawlCaption,
  logoSrc,
  brandTheme,
  modal = false,
}) {
  if (showCrawl) {
    return (
      <CrawlPanel $modal={modal}>
        {crawlSrc ? <img src={crawlSrc} alt="" /> : <Bone style={{ height: '100%' }} />}
        <CrawlSkeletonCard $modal={modal} $show={showCrawlSkeleton} aria-hidden="true">
          <CrawlSkeletonBlock style={{ height: 10, width: '55%' }} />
          <CrawlSkeletonBlock style={{ height: 8, width: '78%' }} />
          <CrawlSkeletonBlock style={{ height: 8, width: '68%' }} />
          <CrawlSkeletonBlock
            $tint="soft"
            style={{ height: modal ? 44 : 56, width: '100%', marginTop: 4 }}
          />
          <CrawlSkeletonBlock $tint="accent" style={{ height: 8, width: '42%' }} />
          <CrawlSkeletonBlock style={{ height: 8, width: '34%' }} />
        </CrawlSkeletonCard>
        <CrawlCaption>{crawlCaption}</CrawlCaption>
      </CrawlPanel>
    );
  }

  if (!factsReady) {
    return (
      <ProfileShell $modal={modal}>
        <HandshakeRow
          profile={profile}
          logoSrc={logoSrc}
          brandTheme={brandTheme}
          modal={modal}
        />
        <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Bone style={{ height: 10, width: '100%' }} />
          <Bone style={{ height: 10, width: '92%' }} />
          <Bone style={{ height: 10, width: '78%' }} />
          <Bone style={{ height: 10, width: '64%' }} />
        </div>
      </ProfileShell>
    );
  }

  return (
    <ProfileShell $modal={modal}>
      <HandshakeRow
        profile={profile}
        logoSrc={logoSrc}
        brandTheme={brandTheme}
        modal={modal}
      />

      <FieldBlock>
        <LightLabel>Business description</LightLabel>
        <DescText>{description}</DescText>
      </FieldBlock>
    </ProfileShell>
  );
}

/**
 * Centered story onboarding in light Flora colors.
 * Pattern from reference screenshots; palette from prior v11.
 * @param {'fullscreen' | 'modal'} presentation — modal sits over blurred Launchpad (v11.1).
 */
export function OnboardingFlow({
  onComplete,
  onSkip,
  presentation = 'fullscreen',
  /** `retail` prefills a retail demo site and exercises the industry fork. */
  flow = 'default',
  /** URL from signup / CRM. Empty/null → ask; set → "found this for you". */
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
  const [step, setStep] = useState(storyboard?.step || 'intro');
  // intro | welcome | detecting | industry-confirm | generating | review
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [customGoal, setCustomGoal] = useState('');
  const [showSubline, setShowSubline] = useState(Boolean(storyboard?.showSubline));
  const [showWebsite, setShowWebsite] = useState(Boolean(storyboard?.showWebsite));
  const [urlState, setUrlState] = useState(null); // null | 'confirmed' | 'editing' | 'no-website'
  const [companyDescription, setCompanyDescription] = useState('');
  const [showThinking, setShowThinking] = useState(false);
  const [showGoalSection, setShowGoalSection] = useState(false);
  const [q1Reply, setQ1Reply] = useState(null);
  const [q2Reply, setQ2Reply] = useState(null);
  const [websiteUrl, setWebsiteUrl] = useState(
    hasSuggestedUrl ? normalizeUrl(resolvedSuggestedUrl) : DEMO_SUGGESTED_URL,
  );
  const [retailAccepted, setRetailAccepted] = useState(null);
  const [skillRevealCount, setSkillRevealCount] = useState(0);
  const [laborIndex, setLaborIndex] = useState(
    typeof storyboard?.laborIndex === 'number' ? storyboard.laborIndex : -1,
  );
  const [laborStatuses, setLaborStatuses] = useState(
    storyboard?.laborStatuses || ['hidden', 'hidden', 'hidden', 'hidden'],
  );
  /** Generating: handshake skeleton first, then website snapshot. */
  const [sitePreviewReady, setSitePreviewReady] = useState(
    Boolean(storyboard?.sitePreviewReady),
  );
  /** After snapshot lands, optional overlay skeleton fades in on the cover. */
  const [showCrawlSkeleton, setShowCrawlSkeleton] = useState(
    Boolean(storyboard?.showCrawlSkeleton),
  );
  /** Elapsed ms on the customizing beat; drives BUILD_TIMELINE. */
  const [buildMs, setBuildMs] = useState(
    typeof storyboard?.buildMs === 'number' ? storyboard.buildMs : 0,
  );
  /** Back from review holds the finished customizing screen instead of replaying it. */
  const [holdBuild, setHoldBuild] = useState(false);
  const welcomeIntroDone = useRef(Boolean(storyboard?.showWebsite));

  const profile = useMemo(() => {
    const host = normalizeUrl(websiteUrl);
    if (host) {
      const next = buildDomainProfile(host);
      // Retail entry forces the industry fork even if heuristics miss the host.
      if (isRetailFlow) return { ...next, isRetail: true, industry: 'Retail' };
      return next;
    }
    // No URL yet — keep welcome copy generic (don't invent a brand).
    return {
      ...buildDomainProfile('example.com'),
      brand: '',
      userName: 'there',
      host: '',
      isRetail: isRetailFlow,
    };
  }, [websiteUrl, isRetailFlow]);
  const [description, setDescription] = useState(profile.description);
  const beats = useMemo(
    () => (retailAccepted ? RETAIL_SETUP_PHASES : profile.setupBeats),
    [retailAccepted, profile.setupBeats],
  );
  const setupKey = beats.map((b) => b.short).join('|');
  const laborComplete = laborStatuses.length > 0 && laborStatuses.every((s) => s === 'done');
  const factsReady = step === 'review' || laborComplete;
  /** Handshake skeleton first; website snapshot for the rest of generating. */
  const showCrawl = step === 'generating' && sitePreviewReady;
  const firstName = profile.userName === 'there' ? null : profile.userName;

  // 1) Profile skeleton  2) Website snapshot  3) Overlay bones on the cover
  useEffect(() => {
    if (freeze) return undefined;
    if (step !== 'generating') {
      setSitePreviewReady(false);
      setShowCrawlSkeleton(false);
      return undefined;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setSitePreviewReady(false);
    setShowCrawlSkeleton(false);
    const toSnapshot = window.setTimeout(
      () => setSitePreviewReady(true),
      prefersReduced ? 200 : 2800,
    );
    const toOverlay = window.setTimeout(
      () => setShowCrawlSkeleton(true),
      prefersReduced ? 320 : 4200,
    );
    return () => {
      window.clearTimeout(toSnapshot);
      window.clearTimeout(toOverlay);
    };
  }, [step, setupKey, freeze]);
  const brandTheme = profile.brandTheme;
  const crawlSrc = brandTheme?.useAssets ? brandTheme.cover : null;
  const logoSrc = brandTheme?.useAssets ? brandTheme.logo : null;

  useEffect(() => {
    if (step !== 'intro') return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setStep('welcome'), prefersReduced ? 400 : 2500);
    return () => window.clearTimeout(t);
  }, [step]);

  // Story beats: title → brief tailor line → website form fades in (no title morph).
  useEffect(() => {
    if (freeze) return undefined;
    if (step !== 'welcome') return undefined;
    if (welcomeIntroDone.current) {
      setShowSubline(false);
      setShowWebsite(true);
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const sublineAt = prefersReduced ? 120 : 1400;
    const websiteAt = prefersReduced ? 280 : 2800;

    const timers = [
      window.setTimeout(() => setShowSubline(true), sublineAt),
      window.setTimeout(() => {
        welcomeIntroDone.current = true;
        setShowSubline(false);
        setShowWebsite(true);
      }, websiteAt),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [step, freeze]);

  const triggerQ1Reply = (reply) => {
    if (!reply) return;
    setQ1Reply(reply);
    setCompanyDescription('');
    setShowThinking(true);
    window.setTimeout(() => {
      setShowThinking(false);
      setShowGoalSection(true);
    }, 1400);
  };

  const handleQ1Send = () => {
    const text = companyDescription.trim();
    if (!text) return;
    triggerQ1Reply(text);
  };

  const handleUrlPillClick = (state, label) => {
    setUrlState(state);
    triggerQ1Reply(label);
  };

  const triggerQ2Reply = (reply) => {
    if (!reply) return;
    setQ2Reply(reply);
    setCustomGoal('');
  };

  const handleQ2Send = () => {
    const text = customGoal.trim();
    if (!text) return;
    triggerQ2Reply(text);
  };

  const handleGoalPillClick = (pill) => {
    triggerQ2Reply(pill);
  };

  useEffect(() => {
    if (step === 'review') {
      setDescription(profile.description);
    }
  }, [profile.description, step]);

  // Default path: one clock for the whole customizing beat, then review.
  useEffect(() => {
    if (freeze || holdBuild) return undefined;
    if (step !== 'generating' || retailAccepted) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBuildMs(BUILD_DONE_MS);
      const t = window.setTimeout(() => setStep('review'), 600);
      return () => window.clearTimeout(t);
    }
    const startedAt = performance.now();
    setBuildMs(0);
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setBuildMs(elapsed);
      if (elapsed >= BUILD_TIMELINE.review) {
        window.clearInterval(tick);
        setStep('review');
      }
    }, 100);
    return () => window.clearInterval(tick);
  }, [step, retailAccepted, freeze, holdBuild]);

  useEffect(() => {
    if (freeze || holdBuild) return undefined;
    if (step !== 'generating' || !retailAccepted) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const gap = prefersReduced ? 120 : PHASE_GAP_MS;
    const delay = prefersReduced ? 180 : 500;
    const scale = prefersReduced ? 0.12 : 1;

    setLaborStatuses(beats.map(() => 'hidden'));
    setLaborIndex(-1);
    setSkillRevealCount(0);

    const timers = [];
    let cursor = delay;
    beats.forEach((beat, i) => {
      const beatMs = Math.max(400, Math.round((beat.ms || 4000) * scale));
      const startAt = cursor;
      timers.push(
        window.setTimeout(() => {
          setLaborIndex(i);
          setLaborStatuses((prev) => {
            const next = [...prev];
            next[i] = 'loading';
            return next;
          });
        }, startAt),
      );
      if (beat.nestSkills) {
        RETAIL_SKILLS.forEach((_, si) => {
          timers.push(
            window.setTimeout(() => {
              setSkillRevealCount((prev) => Math.max(prev, si + 1));
            }, startAt + Math.round(((si + 1) / (RETAIL_SKILLS.length + 1)) * beatMs)),
          );
        });
      }
      timers.push(
        window.setTimeout(() => {
          setLaborStatuses((prev) => {
            const next = [...prev];
            next[i] = 'done';
            return next;
          });
        }, startAt + beatMs),
      );
      cursor = startAt + beatMs + gap;
    });

    timers.push(
      window.setTimeout(() => setStep('review'), cursor + (prefersReduced ? 200 : 600)),
    );

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [step, setupKey, beats, freeze, retailAccepted, holdBuild]);

  const beginWorkspaceSetup = () => {
    setHoldBuild(false);
    setBuildMs(0);
    setStep('generating');
  };

  const goBack = () => {
    if (step === 'review') {
      setHoldBuild(true);
      setBuildMs(BUILD_DONE_MS);
      setStep('generating');
      return;
    }
    if (step === 'generating') {
      setHoldBuild(false);
      setBuildMs(0);
      setStep('welcome');
      return;
    }
    if (step === 'detecting' || step === 'industry-confirm') {
      setStep('welcome');
    }
  };

  const startGenerating = () => {
    if (urlState === 'no-website') {
      beginWorkspaceSetup();
      return;
    }
    const host = normalizeUrl(websiteUrl);
    if (!host) return;
    setWebsiteUrl(host);
    const nextProfile = buildDomainProfile(host);
    const detectedRetail = isRetailFlow || nextProfile.isRetail;
    if (detectedRetail) {
      setStep('detecting');
      return;
    }
    beginWorkspaceSetup();
  };

  useEffect(() => {
    if (!q2Reply || step !== 'welcome') return undefined;
    const t = window.setTimeout(() => startGenerating(), 500);
    return () => window.clearTimeout(t);
  }, [q2Reply]);

  useEffect(() => {
    if (step !== 'detecting') return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(
      () => setStep('industry-confirm'),
      prefersReduced ? 200 : RETAIL_DETECT_MS,
    );
    return () => window.clearTimeout(t);
  }, [step]);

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
      flow: isRetailFlow || retailAccepted ? 'retail' : 'default',
      goal: q2Reply || null,
    });
  };

  const activeBeat =
    laborIndex >= 0
      ? beats[laborIndex]
      : { activity: 'Opening your website', detail: 'Web crawler is starting', done: 'Start' };

  const onWelcome = step === 'welcome' || step === 'intro';
  const onIndustryFork = step === 'detecting' || step === 'industry-confirm';
  const showRetailSkills =
    retailAccepted && (activeBeat?.nestSkills || skillRevealCount > 0);
  /**
   * Progressive moments: loading line for the active beat, then it becomes a card
   * and the next loading line appears underneath.
   */
  const setupCompletedCount =
    step === 'review' || laborComplete
      ? SETUP_MOMENTS.length
      : laborIndex < 0
        ? 0
        : laborStatuses[laborIndex] === 'done'
          ? Math.min(laborIndex + 1, SETUP_MOMENTS.length)
          : Math.min(laborIndex, SETUP_MOMENTS.length);
  const setupLoadingIndex =
    step === 'generating' && setupCompletedCount < SETUP_MOMENTS.length
      ? setupCompletedCount
      : null;
  const showSetupFeed =
    !retailAccepted && (step === 'generating' || step === 'review');
  const buildT = step === 'review' ? BUILD_DONE_MS : buildMs;
  const progressPct = Math.round(setupProgress(step, buildMs) * 100);
  const progressStep =
    step === 'detecting' || step === 'industry-confirm'
      ? 'Industry'
      : step === 'generating'
        ? 'Customizing'
        : step === 'review'
          ? 'Review'
          : 'Website';
  const siteInputId = isModal ? 'v11-1-site' : 'v11-site';

  const flowUi = (
    <Page
      $modal={isModal}
      $anchorTop={showSetupFeed && !isModal}
      role={isModal ? 'dialog' : undefined}
      aria-modal={isModal ? true : undefined}
      aria-labelledby={isModal ? 'v11-onboarding-title' : undefined}
    >
      <BottomGlow $modal={isModal} aria-hidden="true" />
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
      {/* Wordmark on later steps; during welcome it lives inside the centered teaser. */}
      {!onWelcome ? (
        <BrandMark $modal={isModal}>
          <ZendeskIcon aria-hidden="true" />
          <BrandWord>Zendesk</BrandWord>
        </BrandMark>
      ) : null}

      <Stage
        $welcome={onWelcome || onIndustryFork}
        $modal={isModal}
        $wide={!isModal && (step === 'review' || (step === 'generating' && !retailAccepted))}
        key={step === 'generating' || step === 'review' ? 'build' : step}
      >
        {step === 'intro' && (
          <IntroScene>
            <IntroHeadline>
              We&rsquo;re glad you are here{firstName ? `, ${firstName}` : ''}!
            </IntroHeadline>
            <IntroSub>Setting up your Onboarding Assistant</IntroSub>
            <IntroLogoMark aria-hidden="true">
              <ZendeskIcon />
            </IntroLogoMark>
          </IntroScene>
        )}

        {step === 'welcome' && (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $modal={isModal}>
              <BrandMark $modal={isModal}>
                <ZendeskIcon aria-hidden="true" />
                <BrandWord>Zendesk</BrandWord>
              </BrandMark>
              <AssistantMessage id="v11-onboarding-title" aria-live="polite">
                <AssistantHi>Hi{firstName ? `, ${firstName}` : ''}!</AssistantHi>
                <AssistantBody>
                  I&rsquo;m your Zendesk Onboarding Assistant. I work like an implementation
                  partner, setting up your workspace around your business so you&rsquo;re
                  ready to hit the ground running.
                </AssistantBody>
                <AssistantHighlight>
                  It takes ~2 minutes, and you&rsquo;ll be 3&times; more likely to reach
                  your first goal if you complete guided setup.
                </AssistantHighlight>
              </AssistantMessage>

              {!showWebsite && (
                <ThinkingWrap aria-label="Thinking…" style={{ paddingTop: 28, alignSelf: 'flex-start' }}>
                  <ThinkingDot $i={0} />
                  <ThinkingDot $i={1} />
                  <ThinkingDot $i={2} />
                  <span style={{ fontSize: 13, color: '#8b5cf6', marginLeft: 4, fontWeight: 500 }}>Thinking...</span>
                </ThinkingWrap>
              )}

              <WebsiteEnter $modal={isModal} $show={showWebsite}>
                <ConvBlock>
                  {/* Q1 — website */}
                  <ConvSection>
                    <ConvLabel $prominent>Did we get your website right?</ConvLabel>
                    <AssistantBody>
                      Please confirm your website or add more details — I&rsquo;ll use
                      it to build your setup.
                    </AssistantBody>

                    {/* Show the current URL as a preview bubble when not editing */}
                    {urlState !== 'editing' && websiteUrl && urlState !== 'no-website' && (
                      <UrlPreview aria-live="polite">{websiteUrl}</UrlPreview>
                    )}

                    {/* Response pills */}
                    <PillRow role="group" aria-label="Website options">
                      <GoalPill
                        $selected={urlState === 'confirmed'}
                        aria-pressed={urlState === 'confirmed'}
                        onClick={() => handleUrlPillClick('confirmed', 'Looks good')}
                      >
                        Looks good
                      </GoalPill>
                      <GoalPill
                        $selected={urlState === 'editing'}
                        aria-pressed={urlState === 'editing'}
                        onClick={() => setUrlState('editing')}
                      >
                        Edit
                      </GoalPill>
                      <GoalPill
                        $selected={urlState === 'no-website'}
                        aria-pressed={urlState === 'no-website'}
                        onClick={() => handleUrlPillClick('no-website', "I don't have a website")}
                      >
                        I don&rsquo;t have a website
                      </GoalPill>
                    </PillRow>

                    {/* Edit mode: show URL input */}
                    {urlState === 'editing' && (
                      <Field>
                        <Field.Label hidden htmlFor={siteInputId}>Website</Field.Label>
                        <Input
                          id={siteInputId}
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          placeholder="www.example.com"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && normalizeUrl(websiteUrl)) {
                              startGenerating();
                            }
                          }}
                        />
                      </Field>
                    )}

                    {/* Always-visible description / context box */}
                    {!q1Reply && (
                      <ChatInputWrap>
                        <GoalTextarea
                          value={companyDescription}
                          onChange={(e) => setCompanyDescription(e.target.value)}
                          placeholder="Reply…"
                          aria-label="Additional context"
                          rows={1}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleQ1Send();
                            }
                          }}
                        />
                        <ChatSendButton
                          $active={Boolean(companyDescription.trim())}
                          aria-label="Send reply"
                          onClick={handleQ1Send}
                        >
                          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M7 12V2M7 2L3 6M7 2l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </ChatSendButton>
                      </ChatInputWrap>
                    )}
                  </ConvSection>

                  {/* Q1 reply bubble */}
                  {q1Reply && (
                    <ReplyBubbleRow>
                      <ReplyBubbleInner>{q1Reply}</ReplyBubbleInner>
                    </ReplyBubbleRow>
                  )}

                  {/* Thinking indicator */}
                  {showThinking && (
                    <ThinkingWrap aria-label="Thinking…">
                      <ThinkingDot $i={0} />
                      <ThinkingDot $i={1} />
                      <ThinkingDot $i={2} />
                      <span style={{ fontSize: 13, color: '#8b5cf6', marginLeft: 4, fontWeight: 500 }}>Thinking...</span>
                    </ThinkingWrap>
                  )}

                  {/* Q2 — goal (appears after thinking) */}
                  <ConvSection $show={showGoalSection}>
                    <ConvLabel $prominent>Set your first goal</ConvLabel>
                    <AssistantBody>
                      Great — now let&rsquo;s focus your setup around what matters most
                      to your platform. What&rsquo;s your main goal right now?
                      Pick one or tell me in your own words.
                    </AssistantBody>
                    <PillRow role="group" aria-label="Goal options">
                      {GOAL_PILLS.map((pill) => {
                        const isSelected = selectedGoals.includes(pill);
                        return (
                          <GoalPill
                            key={pill}
                            $selected={isSelected}
                            aria-pressed={isSelected}
                            onClick={() => handleGoalPillClick(pill)}
                          >
                            {pill}
                          </GoalPill>
                        );
                      })}
                    </PillRow>
                    {!q2Reply && (
                      <ChatInputWrap>
                        <GoalTextarea
                          value={customGoal}
                          onChange={(e) => setCustomGoal(e.target.value)}
                          placeholder="Reply…"
                          aria-label="Describe your goal"
                          rows={1}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleQ2Send();
                            }
                          }}
                        />
                        <ChatSendButton
                          $active={Boolean(customGoal.trim())}
                          aria-label="Send reply"
                          onClick={handleQ2Send}
                        >
                          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M7 12V2M7 2L3 6M7 2l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </ChatSendButton>
                      </ChatInputWrap>
                    )}
                  </ConvSection>

                  {/* Q2 reply bubble */}
                  {q2Reply && (
                    <ReplyBubbleRow>
                      <ReplyBubbleInner>{q2Reply}</ReplyBubbleInner>
                    </ReplyBubbleRow>
                  )}
                </ConvBlock>

              </WebsiteEnter>
            </TeaserBlock>
          </WelcomeScene>
        )}

        {step === 'detecting' && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal}>
              Reading {profile.host || 'your website'}
            </StoryTitle>
            <StoryBody $modal={isModal}>
              Matching industry signals from your public pages…
            </StoryBody>
            <DetectPill>
              <StatusSpinner size={13} color="foreground.success" decorative />
              Detecting industry
            </DetectPill>
          </StoryStack>
        )}

        {step === 'industry-confirm' && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal}>
              Based on your website, your business is in retail. Does this look
              right?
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

        {(step === 'generating' || step === 'review') && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal}>
              {step === 'generating'
                ? 'Customizing your trial'
                : 'Here’s what we know about you'}
            </StoryTitle>
            {step === 'review' || (showSetupFeed && !isModal) ? (
              <StoryBody
                $modal={isModal}
                $reserve={step !== 'review'}
                aria-hidden={step !== 'review' ? true : undefined}
              >
                {retailAccepted
                  ? 'We’ll use it next for retail skills, knowledge, and your AI agent.'
                  : 'We’ll use it next for knowledge, tickets, and your AI agent.'}
              </StoryBody>
            ) : null}

            {showSetupFeed && !isModal ? (
              <ReviewColumns $stretch>
                <BusinessCard $modal={isModal} $flush>
                  <BusinessHeader
                    profile={{ ...profile, description }}
                    logoSrc={logoSrc}
                    brandTheme={brandTheme}
                    crawlSrc={crawlSrc}
                    t={buildT}
                    celebrate={step === 'review'}
                  />
                </BusinessCard>
                <PersonalizationPanel
                  profile={profile}
                  t={buildT}
                  standalone
                  complete={step === 'review'}
                />
              </ReviewColumns>
            ) : step === 'review' && !isModal ? (
              <ReviewColumns>
                <BusinessCard $modal={isModal} $flush>
                  <BusinessHeader
                    profile={{ ...profile, description }}
                    logoSrc={logoSrc}
                    brandTheme={brandTheme}
                    crawlSrc={crawlSrc}
                    celebrate
                  />
                </BusinessCard>
                <ReviewStatus>
                  {retailAccepted ? (
                    <RetailProgress aria-label="Retail setup complete">
                      <RetailProgressItem>
                        <CheckIcon aria-hidden="true" />
                        Setting up support channels for your customers
                      </RetailProgressItem>
                      <RetailProgressItem>
                        <CheckIcon aria-hidden="true" />
                        Creating views and ticket fields related to your business
                      </RetailProgressItem>
                      <RetailProgressItem>
                        <CheckIcon aria-hidden="true" />
                        <span>
                          Creating starter <strong>retail</strong> skills to automate
                          35% of your contacts
                        </span>
                      </RetailProgressItem>
                    </RetailProgress>
                  ) : null}
                </ReviewStatus>
              </ReviewColumns>
            ) : showSetupFeed ? (
              <BusinessCard $modal={isModal}>
                <BusinessHeader
                  profile={{ ...profile, description }}
                  logoSrc={logoSrc}
                  brandTheme={brandTheme}
                  t={buildT}
                  snapshot={false}
                  celebrate={step === 'review'}
                />
                <PersonalizationPanel
                  profile={profile}
                  t={buildT}
                  complete={step === 'review'}
                />
              </BusinessCard>
            ) : (
              <>
                {showSetupFeed ? (
                  <SetupMomentsFeed
                    host={profile.host}
                    completedCount={setupCompletedCount}
                    loadingIndex={setupLoadingIndex}
                    modal={isModal}
                  />
                ) : null}

                <KnowledgeCard $modal={isModal} $afterFeed={showSetupFeed}>
                  <ProfilePreview
                    profile={profile}
                    description={description}
                    factsReady={factsReady && !showCrawl}
                    showCrawl={showCrawl}
                    showCrawlSkeleton={showCrawlSkeleton}
                    crawlSrc={crawlSrc}
                    crawlCaption={
                      showCrawlSkeleton
                        ? 'Reading your public pages'
                        : `Opening ${profile.host || 'your website'}`
                    }
                    logoSrc={logoSrc}
                    brandTheme={brandTheme}
                    modal={isModal}
                  />
                </KnowledgeCard>

                {(showRetailSkills && skillRevealCount > 0) ||
                (step === 'review' && retailAccepted) ? (
                  <StatusSlot $modal={isModal}>
                    {step === 'generating' ? (
                      <RetailSkillList aria-label="Retail skills">
                        {RETAIL_SKILLS.slice(0, skillRevealCount).map((item) => (
                          <RetailSkillItem key={item}>{item}</RetailSkillItem>
                        ))}
                      </RetailSkillList>
                    ) : (
                      <RetailProgress aria-label="Retail setup complete">
                        <RetailProgressItem>
                          <CheckIcon aria-hidden="true" />
                          Setting up support channels for your customers
                        </RetailProgressItem>
                        <RetailProgressItem>
                          <CheckIcon aria-hidden="true" />
                          Creating views and ticket fields related to your business
                        </RetailProgressItem>
                        <RetailProgressItem>
                          <CheckIcon aria-hidden="true" />
                          <span>
                            Creating starter <strong>retail</strong> skills to
                            automate 35% of your contacts
                          </span>
                        </RetailProgressItem>
                      </RetailProgress>
                    )}
                  </StatusSlot>
                ) : null}
              </>
            )}

            {step === 'review' ? (
              <Actions
                $modal={isModal}
                $reveal
                style={{ width: 'min(100%, 448px)', margin: '24px auto 0' }}
              >
                <Button isPrimary isStretched onClick={finishOnboarding}>
                  Test your AI agent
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
