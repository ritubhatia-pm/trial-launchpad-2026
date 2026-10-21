import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import {
  Button,
  Field,
  IconButton,
  Input,
  Skeleton,
  Spinner,
  Tag,
} from '@zendesk-ui/react-components';
import ZendeskIcon from '@zendesk-ui/assets/icons/20px/logo-zendesk-fill.svg?react';
import SparkleFillIcon from '@zendesk-ui/assets/icons/20px/sparkle-fill.svg?react';
import CircleCheckIcon from '@zendesk-ui/assets/icons/20px/circle-check-fill.svg?react';
import ChevronLeftIcon from '@zendesk-ui/assets/icons/20px/chevron-horizontal-fill.svg?react';
import CheckSmIcon from '@zendeskgarden/svg-icons/src/16/check-sm-stroke.svg?react';
import {
  buildDomainProfile,
  RETAIL_DEMO_URL,
} from '../domainProfile';
import { getStoryboardFrameFromSearch } from '../storyboardFrames';
import { tone, type } from '../flora';
import retailConfirmPhoto from '../assets/retail-confirm.jpg';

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

const glowEnter = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const glowBreathe = keyframes`
  0%, 100% { opacity: 0.85; transform: scale(1, 1); }
  50% { opacity: 1; transform: scale(1.04, 1.18); }
`;

const glowSwell = keyframes`
  0% { opacity: 0; transform: scaleY(0.9); }
  35% { opacity: 1; transform: scaleY(1.12); }
  100% { opacity: 0; transform: scaleY(1); }
`;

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

/**
 * The action grows into place with the ready moment. Height stays collapsed
 * during the delay, so the page doesn't open an empty gap and then fill it.
 */
const buttonArrive = keyframes`
  from {
    grid-template-rows: 0fr;
    opacity: 0;
  }
  to {
    grid-template-rows: 1fr;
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
  box-sizing: border-box;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: max(24px, env(safe-area-inset-top)) 24px 36px;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: ${({ theme }) => tone(theme, 'canvas')};
  color: ${({ theme }) => tone(theme, 'titleFg')};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({ theme }) => theme?.fonts?.system || 'system-ui, sans-serif'};

  /* Personalization: center the stage so large screens don’t pin top-left. */
  ${({ $anchorTop, $modal }) =>
    $anchorTop &&
    !$modal &&
    css`
      justify-content: center;
      align-items: center;
      padding: clamp(40px, 6vh, 72px) clamp(24px, 5vw, 80px);
      padding-top: max(40px, env(safe-area-inset-top));
      padding-bottom: max(40px, env(safe-area-inset-bottom));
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
 * Figma Logo zendesk (8919:2073) — 52×52 mark, titleFg.
 * Same treatment on welcome, industry confirm, and personalization.
 */
const BrandMark = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => tone(theme, 'titleFg')};
  padding: 0;
  flex-shrink: 0;
  width: 52px;
  height: 52px;

  svg {
    width: 52px;
    height: 52px;
    display: block;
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
  box-sizing: border-box;
  /* Welcome: 480 (Figma). Personalization scales; other wide: 960. */
  max-width: ${({ $modal, $wide, $welcome, $personalize }) =>
    $modal
      ? '420px'
      : $personalize
        ? 'min(1120px, 100%)'
        : $wide
          ? '960px'
          : $welcome
            ? '480px'
            : '480px'};
  display: flex;
  flex-direction: column;
  align-items: ${({ $personalize }) => ($personalize ? 'stretch' : 'center')};
  gap: ${({ $personalize }) => ($personalize ? '36px' : '16px')};
  margin-top: ${({ $welcome, $modal }) =>
    $welcome || $modal ? '0' : 'clamp(8px, 3vh, 24px)'};
  margin-inline: auto;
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

/** Screen 1 — Figma “Website entry”: 480px centered column, gap 20. */
const WelcomeScene = styled.div`
  position: relative;
  width: 100%;
  flex: ${({ $modal }) => ($modal ? 1 : 'none')};
  min-height: ${({ $modal }) => ($modal ? '400px' : 'auto')};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const TeaserBlock = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 0;
  gap: 20px;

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
  align-items: stretch;
  gap: 16px;
  width: 100%;
  text-align: center;
  overflow: hidden;
`;

const TeaserTitle = styled.h1`
  margin: 0;
  width: 100%;
  ${type.h1}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

/** Fixed break: “Welcome to your” / “trial, {name}”. Long names wrap on line 2. */
const TitleLine = styled.span`
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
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
  margin: 0;
  ${type.md}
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
  flex-shrink: 0;
  animation: ${cascadeIn} 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** Supporting line — Medium/Default + fg-subtle, full column width (Figma). */
const LeadLine = styled.p`
  margin: 0;
  width: 100%;
  ${type.md}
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

/** Field + helper — Figma gap 12. */
const WebsiteEnter = styled.div`
  width: 100%;
  display: ${({ $show }) => ($show ? 'flex' : 'none')};
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
  pointer-events: ${({ $show }) => ($show ? 'auto' : 'none')};
  animation: ${({ $show }) => ($show ? welcomeLift : 'none')} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
  }
`;

const FieldHint = styled.p`
  margin: 0;
  width: 100%;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

/** Continue + secondary — Figma gap 8. */
const DecisionBlock = styled.div`
  width: 100%;
  display: ${({ $show }) => ($show ? 'flex' : 'none')};
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: ${({ $show }) => ($show ? welcomeLift : 'none')} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SkipLink = styled.div`
  display: flex;
  justify-content: center;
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

/**
 * Retail industry confirm — Figma 8901:10359 (rough) + Mobbin confirmation patterns.
 * Finding on the left, decision + photo on the right; 52px Zendesk mark above.
 */
const RetailConfirmScene = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  text-align: left;
`;

const RetailConfirmRow = styled.div`
  display: grid;
  grid-template-columns: minmax(220px, 0.9fr) 1px minmax(0, 1.35fr);
  gap: 52px;
  align-items: center;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`;

const RetailFinding = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

const RetailEyebrow = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const RetailHeadline = styled.h1`
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  ${type.h1}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  text-wrap: balance;
`;

const RetailAccent = styled.span`
  color: ${({ theme }) => tone(theme, 'retailAccent')};
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
`;

const RetailDivider = styled.div`
  width: 1px;
  align-self: stretch;
  min-height: 160px;
  background: ${({ theme }) => tone(theme, 'border')};

  @media (max-width: 900px) {
    width: 100%;
    height: 1px;
    min-height: 0;
  }
`;

const RetailDecision = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
  min-width: 0;

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`;

const RetailPhoto = styled.div`
  flex-shrink: 0;
  width: 209px;
  height: 180px;
  border-radius: 24px;
  overflow: hidden;
  background: ${({ theme }) => tone(theme, 'recessed')};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  @media (max-width: 720px) {
    width: 100%;
    max-width: 280px;
    height: 180px;
  }
`;

const RetailDecisionCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  flex: 1;
`;

const RetailQuestion = styled.h2`
  margin: 0;
  ${type.xl}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const RetailBody = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  text-wrap: balance;
`;

const RetailActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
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
  /** Figma order: knowledge → agent → views → ticket. */
  views: { start: 18600, artifacts: [], done: 22200 },
  ticket: { start: 22800, artifacts: [], done: 25800 },
  /** A short breath after the last row, then the ready moment and the button. */
  review: 26400,
};

/** Confirmed retail adds starter skills between the agent and views. */
const RETAIL_BUILD_TIMELINE = {
  ...BUILD_TIMELINE,
  skills: { start: 18600, artifacts: [19800, 20600, 21400], done: 22000 },
  views: { start: 22600, artifacts: [], done: 26200 },
  ticket: { start: 26800, artifacts: [], done: 29800 },
  review: 30400,
};

const buildTimelineFor = (retail) => (retail ? RETAIL_BUILD_TIMELINE : BUILD_TIMELINE);

const BUILD_DONE_MS = Number.MAX_SAFE_INTEGER;

/**
 * Three fixed beats. The bar holds still on each screen and jumps once when the beat changes:
 * 1. Website entry — one third
 * 2. Customizing the trial, including the retail confirm — two thirds
 * 3. Here's what we know — full
 */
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
  position: relative;
  width: ${({ $size = 48 }) => `${$size}px`};
  height: ${({ $size = 48 }) => `${$size}px`};
  border-radius: 12px;
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({ theme, $accent }) => $accent || tone(theme, 'emphasis')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  ${type.lg}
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

/** Figma 78:1255 “Ready to begin” — 32px pad, 20px gap to CTA, xl radius. */
const PersonalPanel = styled.div`
  --ack: ${({ theme }) => tone(theme, 'successBorder')};
  --sheen: ${({ theme }) => tone(theme, 'successSoft')};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: ${({ theme }) => theme.borderRadii.xl};
  background: ${({ theme }) => tone(theme, 'surface')};
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({ $standalone }) =>
    $standalone &&
    css`
      flex: 1 1 0;
      min-width: 0;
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
  color: ${({ theme }) => tone(theme, 'success')};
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
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
`;

/** Figma setup item: 20px check + 14px gap, 16px vertical padding. */
const PersonalRow = styled.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding: 16px 0;
  background: transparent;
  border-bottom: 1px solid ${({ theme }) => tone(theme, 'borderSubtle')};

  &:last-child {
    border-bottom: none;
  }
`;

const RowBody = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const RowTitle = styled.span`
  ${type.md}
  color: ${({ theme, $state }) =>
    $state === 'pending' ? tone(theme, 'mutedFg') : tone(theme, 'titleFg')};
  overflow-wrap: anywhere;
`;

/** Flora Loader text — purple base with a light sweep while the row is active. */
const loaderShimmer = keyframes`
  0% { background-position: 180% center; }
  100% { background-position: -180% center; }
`;

const LoaderText = styled.span`
  ${type.md}
  display: inline;
  overflow-wrap: anywhere;
  /* Soft sweep: base setup purple with a slight lift, not a bright flash. */
  background-image: linear-gradient(
    90deg,
    ${({ theme }) => tone(theme, 'setup')} 0%,
    ${({ theme }) => tone(theme, 'setup')} 42%,
    ${({ theme }) =>
      `color-mix(in srgb, ${tone(theme, 'setup')} 72%, white)`} 50%,
    ${({ theme }) => tone(theme, 'setup')} 58%,
    ${({ theme }) => tone(theme, 'setup')} 100%
  );
  background-size: 280% auto;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: ${loaderShimmer} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    color: ${({ theme }) => tone(theme, 'setup')};
    -webkit-text-fill-color: ${({ theme }) => tone(theme, 'setup')};
  }
`;

const RowHostLink = styled.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({ theme }) => tone(theme, 'link')};
  }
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

/** Setup rows for the personalization card (Figma order + copy). */
function buildPersonalItems(profile, retail = false) {
  const host = profile.host || 'your website';
  const skills = retail
    ? [
        {
          id: 'skills',
          waiting: 'Creating starter retail skills',
          loading: 'Creating starter retail skills',
          done: 'Retail skills ready for common requests',
          linkHost: false,
          artifacts: [],
        },
      ]
    : [];
  return [
    {
      id: 'knowledge',
      waiting: `Adding ${host} as a knowledge source`,
      loading: `Adding ${host} as a knowledge source`,
      done: `Added ${host} as a knowledge source`,
      linkHost: true,
      artifacts: [],
    },
    {
      id: 'agent',
      waiting: 'Building an AI agent that knows your business',
      loading: 'Building an AI agent that knows your business',
      done: 'Built an AI agent that knows your business',
      linkHost: false,
      artifacts: [],
    },
    ...skills,
    {
      id: 'views',
      waiting: 'Giving you relevant views and custom fields',
      loading: 'Giving you relevant views and custom fields',
      done: 'Gave you relevant views and custom fields',
      linkHost: false,
      artifacts: [],
    },
    {
      id: 'ticket',
      waiting: 'Creating a sample ticket',
      loading: 'Creating a sample ticket',
      done: 'Created a sample ticket',
      linkHost: false,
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

function rowLabel(item, state) {
  if (state === 'done') return item.done;
  if (state === 'loading') return item.loading;
  return item.waiting;
}

/** Split “Added {host} as a knowledge source” so the host can be a link. */
function KnowledgeDoneLabel({ host }) {
  return (
    <>
      Added{' '}
      <RowHostLink href={`https://${host}`} target="_blank" rel="noreferrer">
        {host}
      </RowHostLink>{' '}
      as a knowledge source
    </>
  );
}

/** CTA under checklist — spacing comes from PersonalPanel gap (Figma 20px). */
const PanelCta = styled.div`
  margin-top: 0;
  width: fit-content;
  max-width: 100%;
`;

function PersonalizationPanel({
  profile,
  t = BUILD_DONE_MS,
  standalone = false,
  complete = false,
  retail = false,
  onContinue,
}) {
  const timeline = buildTimelineFor(retail);
  const host = profile.host || 'your website';
  const items = buildPersonalItems(profile, retail).map((item) => ({
    ...item,
    ...itemProgress(item.id, item.artifacts.length, t, timeline),
  }));
  return (
    <PersonalPanel $standalone={standalone} $complete={complete}>
      <PersonalList>
        {items.map((item, index) => {
          const { state } = item;
          const label = rowLabel(item, state);
          return (
            <PersonalRow key={item.id} $state={state}>
              <RowMark>
                {state === 'done' ? (
                  <DoneCheck
                    key={complete ? 'confirmed' : 'done'}
                    $confirmDelay={complete ? 180 + index * 110 : undefined}
                  >
                    <CheckSmIcon aria-label="Done" />
                  </DoneCheck>
                ) : state === 'loading' ? (
                  <StatusSpinner
                    size={16}
                    color="foreground.subtle"
                    label={item.loading}
                  />
                ) : (
                  <RowPending aria-hidden="true" />
                )}
              </RowMark>
              <RowBody>
                {state === 'loading' ? (
                  <LoaderText role="status" aria-label={label}>
                    {label}
                  </LoaderText>
                ) : (
                  <RowTitle $state={state}>
                    {state === 'done' && item.linkHost ? (
                      <KnowledgeDoneLabel host={host} />
                    ) : (
                      label
                    )}
                  </RowTitle>
                )}
              </RowBody>
            </PersonalRow>
          );
        })}
      </PersonalList>
      {complete && onContinue ? (
        <PanelCta>
          <Actions $reveal>
            <Button isPrimary onClick={onContinue}>
              Test your AI agent
            </Button>
          </Actions>
        </PanelCta>
      ) : null}
    </PersonalPanel>
  );
}

const PersonalizeScene = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 36px;
  text-align: left;
`;

const PersonalizeIntro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

const PersonalizeHeading = styled.h1`
  margin: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  ${type.display}
  color: ${({ theme }) => tone(theme, 'titleFg')};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 6px;
    color: ${({ theme }) => tone(theme, 'setup')};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`;

const PersonalizeSub = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

/** Figma Trial summary: ~659 + 48 + 333. */
const PersonalizeColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 659fr) minmax(260px, 333fr);
  gap: 48px;
  align-items: start;
  width: 100%;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

const BrandPreview = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
  width: 100%;
`;

const BrandPreviewIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const BrandPreviewCopy = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const BrandPreviewName = styled.p`
  margin: 0;
  ${type.lg}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const BrandPreviewHost = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const BrandPreviewShot = styled.div`
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: ${({ theme }) => tone(theme, 'recessed')};
  /* Figma intro animation: 309 × ~235 visible in 333 × 336 stage. */
  aspect-ratio: 309 / 235;
  max-height: min(280px, 36vh);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
`;

function BrandSidePreview({ profile, logoSrc, brandTheme, crawlSrc, t }) {
  const identityReady = t >= BUILD_TIMELINE.identity;
  const siteReady = t >= BUILD_TIMELINE.snapshot;
  const host = profile.host || '';

  return (
    <BrandPreview>
      <BrandPreviewIdentity>
        <BusinessLogo
          $accent={brandTheme?.accent}
          $logoScale={brandTheme?.logoScale ?? 1}
          aria-hidden="true"
        >
          {identityReady && logoSrc ? (
            <img src={logoSrc} alt="" />
          ) : identityReady ? (
            profile.logoInitial
          ) : (
            <Bone style={{ position: 'absolute', inset: 0, height: 'auto', borderRadius: 12 }} />
          )}
        </BusinessLogo>
        <BrandPreviewCopy>
          {identityReady ? (
            <>
              <BrandPreviewName>{profile.brand}</BrandPreviewName>
              {host ? <BrandPreviewHost>{host}</BrandPreviewHost> : null}
            </>
          ) : (
            <>
              <Bone style={{ height: 18, width: 140, marginBottom: 6 }} />
              <Bone style={{ height: 14, width: 110 }} />
            </>
          )}
        </BrandPreviewCopy>
      </BrandPreviewIdentity>
      <BrandPreviewShot>
        {siteReady && crawlSrc ? (
          <img src={crawlSrc} alt={`${host || 'Website'} homepage`} />
        ) : (
          <Bone style={{ width: '100%', height: '100%', borderRadius: 0 }} />
        )}
      </BrandPreviewShot>
    </BrandPreview>
  );
}

function normalizeUrl(raw) {
  return String(raw)
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0];
}

/** Static title — two lines like the frame; soft word entrance only. */
function WelcomeTitle({ firstName, id }) {
  const line1 = ['Welcome', 'to', 'your'];
  const line2 = firstName ? ['trial,', firstName] : ['trial'];

  let delay = 420;
  const renderWords = (words) =>
    words.map((word, i) => {
      const wordDelay = delay;
      delay += 70;
      return (
        <TitleWord key={`${word}-${i}`} $delay={wordDelay}>
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </TitleWord>
      );
    });

  return (
    <TeaserTitle id={id}>
      <TitleLine>{renderWords(line1)}</TitleLine>
      <TitleLine>{renderWords(line2)}</TitleLine>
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
  const [websiteUrl, setWebsiteUrl] = useState(
    hasSuggestedUrl ? normalizeUrl(resolvedSuggestedUrl) : DEMO_SUGGESTED_URL,
  );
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
    if (profile.isRetail) {
      setBuildMs(0);
      setAllowScan(true);
      setStep('industry-confirm');
      return;
    }
    beginWorkspaceSetup();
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
    });
  };

  const skipWelcomeSetup = () => {
    onComplete?.({
      ...profile,
      description,
      retailAccepted: null,
      flow: isRetailFlow ? 'retail' : 'default',
      skippedSetup: true,
    });
  };

  const onWelcome = step === 'welcome';
  const onIndustryFork = step === 'industry-confirm';
  const showSetupFeed = step === 'generating' || step === 'review';
  const buildT = step === 'review' ? BUILD_DONE_MS : buildMs;
  const siteInputId = isModal ? 'v12-nl-site' : 'v12-nl-site';

  const flowUi = (
    <Page
      $modal={isModal}
      $anchorTop={showSetupFeed && !isModal}
      role={isModal ? 'dialog' : undefined}
      aria-modal={isModal ? true : undefined}
      aria-labelledby={isModal ? 'v12-nl-onboarding-title' : undefined}
    >
      <BottomGlow $modal={isModal} $swell={step === 'review'} />
      {step !== 'welcome' ? (
        <BackButton $modal={isModal} onClick={goBack} aria-label="Back" size="small">
          <ChevronLeftIcon />
        </BackButton>
      ) : null}
      {/* Industry + personalization embed their own mark; other mid-flow steps use this. */}
      {!onWelcome && !showSetupFeed && !onIndustryFork ? (
        <BrandMark $modal={isModal}>
          <ZendeskIcon role="img" aria-label="Zendesk" />
        </BrandMark>
      ) : null}

      <Stage
        $welcome={onWelcome}
        $modal={isModal}
        $personalize={!isModal && showSetupFeed}
        $wide={onIndustryFork}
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
                  id="v12-nl-onboarding-title"
                  firstName={firstName}
                />
                {showWebsite ? (
                  <LeadLine $show>
                    Just add your website and we&rsquo;ll customize your Trial with an
                    Agent, knowledge, and tickets that are personal to your business.
                  </LeadLine>
                ) : null}
                {showSubline && !showWebsite ? (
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

              <WebsiteEnter $show={showWebsite}>
                <Field>
                  <Field.Label htmlFor={siteInputId}>Your website</Field.Label>
                  <Input
                    id={siteInputId}
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="swiftfinance.io"
                    autoFocus={showWebsite}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && normalizeUrl(websiteUrl)) {
                        startGenerating();
                      }
                    }}
                  />
                </Field>
                {hasSuggestedUrl ? (
                  <FieldHint>
                    This site came from your account details, but you can edit if
                    needed.
                  </FieldHint>
                ) : null}
              </WebsiteEnter>

              <DecisionBlock $show={showWebsite}>
                <Button
                  isPrimary
                  isStretched
                  disabled={!normalizeUrl(websiteUrl)}
                  onClick={startGenerating}
                >
                  Continue
                </Button>
                <SkipLink>
                  <Button isBasic onClick={skipWelcomeSetup}>
                    I don&rsquo;t have a website
                  </Button>
                </SkipLink>
              </DecisionBlock>
            </TeaserBlock>
          </WelcomeScene>
        )}

        {step === 'industry-confirm' && (
          <RetailConfirmScene>
            <BrandMark>
              <ZendeskIcon role="img" aria-label="Zendesk" />
            </BrandMark>

            <RetailConfirmRow>
              <RetailFinding>
                <RetailEyebrow>Based on your website</RetailEyebrow>
                <RetailHeadline id="v12-nl-onboarding-title">
                  <span>Your business</span>
                  <span>
                    is in <RetailAccent>retail</RetailAccent>.
                  </span>
                </RetailHeadline>
              </RetailFinding>

              <RetailDivider aria-hidden="true" />

              <RetailDecision>
                <RetailPhoto>
                  <img
                    src={retailConfirmPhoto}
                    alt=""
                    width={209}
                    height={180}
                  />
                </RetailPhoto>
                <RetailDecisionCopy>
                  <RetailQuestion>Does that sound right?</RetailQuestion>
                  <RetailBody>
                    If so, Zendesk can automate returns, order tracking, and other
                    common requests.
                  </RetailBody>
                  <RetailActions>
                    <Button isPrimary onClick={confirmRetail}>
                      Yes, set up for retail
                    </Button>
                    <Button isBasic onClick={skipRetailSetup}>
                      No, skip retail setup
                    </Button>
                  </RetailActions>
                </RetailDecisionCopy>
              </RetailDecision>
            </RetailConfirmRow>
          </RetailConfirmScene>
        )}

        {(step === 'generating' || step === 'review') && (
          <PersonalizeScene>
            <BrandMark>
              <ZendeskIcon role="img" aria-label="Zendesk" />
            </BrandMark>

            <PersonalizeIntro>
              <PersonalizeHeading id="v12-nl-onboarding-title">
                <SparkleFillIcon aria-hidden="true" />
                <span>
                  {step === 'review'
                    ? profile.brand
                      ? `Your trial is ready for ${profile.brand}`
                      : 'Your trial is ready'
                    : 'Customizing your trial'}
                </span>
              </PersonalizeHeading>
              <PersonalizeSub>
                {step === 'review'
                  ? retailAccepted
                    ? 'We\u2019ll use it next for retail skills, knowledge, and your AI agent.'
                    : 'See how Zendesk delivers faster resolutions and better outcomes.'
                  : 'This takes about a minute. Everything comes from your website.'}
              </PersonalizeSub>
            </PersonalizeIntro>

            <PersonalizeColumns>
              <PersonalizationPanel
                profile={profile}
                t={buildT}
                standalone
                complete={step === 'review'}
                retail={retailSetup}
                onContinue={step === 'review' ? finishOnboarding : undefined}
              />
              <BrandSidePreview
                profile={profile}
                logoSrc={logoSrc}
                brandTheme={brandTheme}
                crawlSrc={crawlSrc}
                t={buildT}
              />
            </PersonalizeColumns>
          </PersonalizeScene>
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
