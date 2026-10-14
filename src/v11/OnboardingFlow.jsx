import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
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
import ChevronLeftIcon from '@zendesk-ui/assets/icons/20px/chevron-horizontal-fill.svg?react';
import {
  buildDomainProfile,
  RETAIL_DEMO_URL,
  RETAIL_SKILLS,
} from './domainProfile';
import { getStoryboardFrameFromSearch } from './storyboardFrames';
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

/** Glow rises from below the fold and blooms past its resting strength. */
const glowRise = keyframes`
  0% {
    opacity: 0;
    transform: translateY(100%) scale(0.85, 0.35);
  }
  70% {
    opacity: 1;
    transform: translateY(0) scale(1, 1.25);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1, 1);
  }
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
 * Soft wash that rises from the bottom edge of the screen.
 */
const BottomGlow = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: 46vh;
  min-height: 240px;
  max-height: 460px;
  pointer-events: none;
  user-select: none;
  transform-origin: 50% 100%;
  background: linear-gradient(
    to top,
    rgba(168, 214, 112, 0.95) 0%,
    rgba(198, 232, 161, 0.62) 28%,
    rgba(232, 245, 214, 0.28) 58%,
    rgba(244, 245, 245, 0) 100%
  );
  animation:
    ${glowRise} 1.15s cubic-bezier(0.16, 1, 0.3, 1) both,
    ${glowBreathe} 4.5s ease-in-out 1.15s infinite;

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

  ${({ $modal }) =>
    $modal &&
    css`
      position: absolute;
      width: 100%;
      height: 42%;
      min-height: 0;
      max-height: none;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;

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

const Stage = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  /* Welcome stays narrow. Setup and review share the two-column width. */
  max-width: ${({ $modal, $wide }) =>
    $modal ? '420px' : $wide ? '960px' : '480px'};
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
  align-items: center;
  text-align: center;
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
  ${type.h1}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;

  @media (max-width: 380px) {
    text-wrap: balance;
  }
`;

const TitleWord = styled.span`
  display: inline-block;
  animation: ${welcomeLift} 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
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
  ${({ $show }) =>
    $show &&
    css`
      animation: ${welcomeLift} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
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
        animation: ${welcomeLift} 0.75s cubic-bezier(0.16, 1, 0.3, 1) both;
      }

      > *:nth-child(1) {
        animation-delay: 0.8s;
      }
      > *:nth-child(2) {
        animation-delay: 0.96s;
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
  ${type.h1}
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
      animation: ${cascadeIn} 0.5s cubic-bezier(0.22, 1, 0.36, 1) 1.1s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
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
  review: 27200,
};

/** Confirmed retail adds starter skills between the agent and the sample ticket. */
const RETAIL_BUILD_TIMELINE = {
  ...BUILD_TIMELINE,
  skills: { start: 18600, artifacts: [19800, 20600, 21400], done: 22000 },
  ticket: { start: 22600, artifacts: [], done: 26200 },
  views: { start: 26800, artifacts: [], done: 29800 },
  review: 31200,
};

const buildTimelineFor = (retail) => (retail ? RETAIL_BUILD_TIMELINE : BUILD_TIMELINE);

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
  background: #f8f9f9;
`;

const SiteView = styled.div`
  position: relative;
  /* Tall enough for the homepage hero, short enough that the button stays on screen. */
  height: 168px;
  overflow: hidden;
  isolation: isolate;
  background: #eef2f4;

  img {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${({ $zoom }) => $zoom || 'center top'};
    opacity: ${({ $ready }) => ($ready ? 1 : 0)};
    transition: opacity 0.6s ease;
  }

  /*
   * Fades the lower half of the snapshot into the card, so a busy or cut-off
   * page dissolves under the logo. Eased stops avoid a visible band.
   */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: ${({ theme }) => {
      const card = tone(theme, 'surface');
      const mix = (pct) => `color-mix(in srgb, ${card} ${pct}%, transparent)`;
      return `linear-gradient(0deg, ${card} 0%, ${mix(92)} 12%, ${mix(72)} 26%, ${mix(46)} 40%, ${mix(22)} 54%, ${mix(7)} 66%, transparent 78%)`;
    }};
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
    height: 40%;
    background: ${({ theme }) =>
      `linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${tone(theme, 'success')} 18%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({ theme }) => `color-mix(in srgb, ${tone(theme, 'success')} 70%, transparent)`};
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
  z-index: 3;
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

const chunkIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const StreamParagraph = styled.span`
  display: block;

  & + & {
    margin-top: 8px;
  }
`;

/** Unrevealed chunks keep their space so the paragraph never reflows while streaming. */
const StreamChunk = styled.span`
  visibility: ${({ $shown }) => ($shown ? 'visible' : 'hidden')};

  ${({ $shown }) =>
    $shown &&
    css`
      animation: ${chunkIn} 0.4s ease-out both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

const STREAM_WORD_MS = 32;
const STREAM_SENTENCE_PAUSE_MS = 140;

/** Splits text into paragraphs of words, each with a scheduled start time. */
function buildStream(text) {
  let at = 0;
  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => {
      const chunks = paragraph.split(/\s+/).map((word) => {
        const chunk = { text: word, at };
        at += STREAM_WORD_MS + (/[.!?]$/.test(word) ? STREAM_SENTENCE_PAUSE_MS : 0);
        return chunk;
      });
      at += STREAM_SENTENCE_PAUSE_MS;
      return chunks;
    });
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  );
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!query) return undefined;
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * ChatGPT-style reveal driven by `elapsed` (ms since generation started; negative = not started).
 * The parent clock ticks every 100ms, so a per-frame clock takes over once streaming starts —
 * otherwise words land in visible batches.
 * Screen readers get the whole text once at the start instead of a fragment per word.
 */
function StreamingText({ text, elapsed }) {
  const reduced = usePrefersReducedMotion();
  const paragraphs = useMemo(() => buildStream(text), [text]);
  const [frameElapsed, setFrameElapsed] = useState(-1);
  const elapsedRef = useRef(elapsed);
  elapsedRef.current = elapsed;
  const started = elapsed >= 0;
  const now = Math.max(elapsed, frameElapsed);
  const chunks = paragraphs.flat();
  const lastChunk = chunks[chunks.length - 1];
  const done = reduced || (started && (!lastChunk || now >= lastChunk.at));
  const isShown = (chunk) => started && (reduced || now >= chunk.at);

  useEffect(() => {
    if (!started) setFrameElapsed(-1);
  }, [started]);

  useEffect(() => {
    if (!started || done) return undefined;
    const origin = performance.now() - elapsedRef.current;
    let frame = requestAnimationFrame(function tick() {
      setFrameElapsed(performance.now() - origin);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [started, done]);

  return (
    <>
      {started ? <VisuallyHidden>{text}</VisuallyHidden> : null}
      <span aria-hidden="true">
        {paragraphs.map((paragraph, p) => (
          <StreamParagraph key={p}>
            {paragraph.map((chunk, c) => (
              <Fragment key={c}>
                {c > 0 ? ' ' : null}
                <StreamChunk $shown={isShown(chunk)}>{chunk.text}</StreamChunk>
              </Fragment>
            ))}
          </StreamParagraph>
        ))}
      </span>
    </>
  );
}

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
  timeline = BUILD_TIMELINE,
}) {
  const meta = [profile.host, profile.industry].filter(Boolean).join(' \u00b7 ');
  const host = profile.host || 'your website';
  const siteReady = t >= BUILD_TIMELINE.snapshot;
  const identityReady = t >= BUILD_TIMELINE.identity;
  const aboutReady = t >= BUILD_TIMELINE.about;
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

  return (
    <>
      {snapshot ? (
        <SiteFrame>
          <SiteView
            $ready={siteReady}
            $scanning={siteReady && !setupComplete}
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
        <BusinessBlurb $hidden={!aboutReady}>
          <StreamingText text={profile.description} elapsed={t - BUILD_TIMELINE.about} />
        </BusinessBlurb>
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
  align-items: center;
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
  justify-content: ${({ $block }) => ($block ? 'flex-start' : 'center')};
  min-height: ${({ $block }) => ($block ? 'auto' : '32px')};
  padding: ${({ $block }) => ($block ? '8px 12px' : '6px 12px')};
  border-radius: ${({ $block }) => ($block ? '8px' : '99px')};
  text-align: ${({ $block }) => ($block ? 'left' : 'center')};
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
      loading: `Setting up views and custom fields for ${brand}\u2026`,
      done: `Views and custom fields configured for ${brand}`,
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
        <TitleWord key={`${word}-${i}`} $delay={420 + i * 70}>
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </TitleWord>
      ))}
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
  onSkip,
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
  const [websiteUrl, setWebsiteUrl] = useState(
    hasSuggestedUrl ? normalizeUrl(resolvedSuggestedUrl) : DEMO_SUGGESTED_URL,
  );
  const [retailAccepted, setRetailAccepted] = useState(null);
  /** Elapsed ms on the customizing beat; drives BUILD_TIMELINE. */
  const [buildMs, setBuildMs] = useState(
    typeof storyboard?.buildMs === 'number' ? storyboard.buildMs : 0,
  );
  /** Back from review holds the finished customizing screen instead of replaying it. */
  const [holdBuild, setHoldBuild] = useState(false);
  /** Where the customizing clock resumes from (0, or the industry pause). */
  const resumeFromRef = useRef(0);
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
  const needsIndustryConfirm = Boolean(profile.isRetail) && retailAccepted === null;
  const retailSetup = Boolean(retailAccepted);
  const timeline = buildTimelineFor(retailSetup);
  const brandTheme = profile.brandTheme;
  const crawlSrc = brandTheme?.useAssets ? brandTheme.cover : null;
  const logoSrc = brandTheme?.useAssets ? brandTheme.logo : null;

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

  // One clock for the whole customizing beat, then review. Retail sites pause
  // at the industry beat for the confirm, then resume from the same point.
  useEffect(() => {
    if (freeze || holdBuild) return undefined;
    if (step !== 'generating') return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (needsIndustryConfirm) {
        setBuildMs(BUILD_TIMELINE.industry);
        setStep('industry-confirm');
        return undefined;
      }
      setBuildMs(BUILD_DONE_MS);
      const t = window.setTimeout(() => setStep('review'), 600);
      return () => window.clearTimeout(t);
    }
    const startedAt = performance.now() - resumeFromRef.current;
    setBuildMs(resumeFromRef.current);
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      if (needsIndustryConfirm && elapsed >= BUILD_TIMELINE.industry) {
        window.clearInterval(tick);
        setBuildMs(BUILD_TIMELINE.industry);
        setStep('industry-confirm');
        return;
      }
      setBuildMs(elapsed);
      if (elapsed >= timeline.review) {
        window.clearInterval(tick);
        setStep('review');
      }
    }, 100);
    return () => window.clearInterval(tick);
  }, [step, needsIndustryConfirm, freeze, holdBuild, timeline]);

  const beginWorkspaceSetup = (fromMs = 0) => {
    resumeFromRef.current = fromMs;
    setHoldBuild(false);
    setBuildMs(fromMs);
    setStep('generating');
  };

  const goBack = () => {
    if (step === 'review') {
      setHoldBuild(true);
      setBuildMs(BUILD_DONE_MS);
      setStep('generating');
      return;
    }
    if (step === 'generating' || step === 'industry-confirm') {
      setHoldBuild(false);
      setBuildMs(0);
      setRetailAccepted(null);
      setStep('welcome');
    }
  };

  const startGenerating = () => {
    const host = normalizeUrl(websiteUrl);
    if (!host) return;
    setWebsiteUrl(host);
    setDescription(buildDomainProfile(host).description);
    setRetailAccepted(null);
    beginWorkspaceSetup(0);
  };

  const confirmRetail = () => {
    setRetailAccepted(true);
    beginWorkspaceSetup(BUILD_TIMELINE.industry);
  };

  const skipRetailSetup = () => {
    setRetailAccepted(false);
    beginWorkspaceSetup(BUILD_TIMELINE.industry);
  };

  const finishOnboarding = () => {
    onComplete?.({
      ...profile,
      description,
      retailAccepted,
      flow: retailAccepted ? 'retail' : 'default',
    });
  };

  const onWelcome = step === 'welcome';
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
      <BottomGlow key={`glow-${step}`} $modal={isModal} $swell={step === 'review'} aria-hidden="true" />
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
          <ZendeskIcon role="img" aria-label="Zendesk" />
        </BrandMark>
      ) : null}

      <Stage
        $welcome={onWelcome || onIndustryFork}
        $modal={isModal}
        $wide={!isModal && showSetupFeed}
        key={step === 'generating' || step === 'review' ? 'build' : step}
      >
        {step === 'welcome' && (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $modal={isModal}>
              <BrandMark $modal={isModal}>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>
              <TitleCluster>
                <WelcomeTitle
                  id="v11-onboarding-title"
                  firstName={firstName}
                />
                <LeadLine $modal={isModal} $show={showWebsite}>
                  Just add your website and we&rsquo;ll customize your Trial with an
                  Agent, knowledge, and tickets that are personal to your business.
                </LeadLine>
              </TitleCluster>
              {showSubline && !showWebsite && (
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
              )}

              <WebsiteEnter $modal={isModal} $show={showWebsite}>
                <Field>
                  <Field.Label hidden htmlFor={siteInputId}>
                    Website
                  </Field.Label>
                  <Input
                    id={siteInputId}
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="www.example.com"
                    autoFocus={showWebsite}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && normalizeUrl(websiteUrl)) {
                        startGenerating();
                      }
                    }}
                  />
                  {hasSuggestedUrl ? (
                    <Field.Hint>
                      This site came from your account details, but you can edit if
                      needed.
                    </Field.Hint>
                  ) : null}
                </Field>

                <DecisionBlock $modal={isModal}>
                  <Actions $modal={isModal}>
                    <Button
                      isPrimary
                      isStretched
                      disabled={!normalizeUrl(websiteUrl)}
                      onClick={startGenerating}
                    >
                      Continue
                    </Button>
                  </Actions>
                  {onSkip ? (
                    <ManualAction isLink onClick={onSkip}>
                      Or set up manually.
                    </ManualAction>
                  ) : null}
                </DecisionBlock>
              </WebsiteEnter>
            </TeaserBlock>
          </WelcomeScene>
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
                ? profile.brand
                  ? `Customizing your trial for ${profile.brand}`
                  : 'Customizing your trial'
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
                {retailAccepted
                  ? 'We\u2019ll use it next for retail skills, knowledge, and your AI agent.'
                  : 'We\u2019ll use it next for knowledge, tickets, and your AI agent.'}
              </StoryBody>
            ) : null}

            {!isModal ? (
              <ReviewColumns $stretch>
                <BusinessCard $modal={isModal} $flush>
                  <BusinessHeader
                    profile={{ ...profile, description }}
                    logoSrc={logoSrc}
                    brandTheme={brandTheme}
                    crawlSrc={crawlSrc}
                    t={buildT}
                    timeline={timeline}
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
