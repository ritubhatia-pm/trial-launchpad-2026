import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styled, { css, keyframes } from "styled-components";
import {
  Button,
  Field,
  IconButton,
  Input,
  Skeleton,
  Spinner,
  Tag,
  Textarea,
} from "@zendesk-ui/react-components";
import ZendeskIcon from "@zendesk-ui/assets/icons/20px/logo-zendesk-fill.svg?react";
import SparkleFillIcon from "@zendesk-ui/assets/icons/20px/sparkle-fill.svg?react";
import CircleCheckFillIcon from "@zendesk-ui/assets/icons/20px/circle-check-fill.svg?react";
import ChevronLeftIcon from "@zendesk-ui/assets/icons/20px/chevron-horizontal-fill.svg?react";
import {
  buildDomainProfile,
  buildDescriptionProfile,
  RETAIL_DEMO_URL,
  RETAIL_SKILLS,
} from "./domainProfile";
import {
  DESCRIPTION_ERROR_COPY,
  assessBusinessDescription,
  reviewBusinessDescription,
} from "./businessDescription";
import { getStoryboardFrameFromSearch } from "./storyboardFrames";
import { tone, type } from "./flora";
import retailConfirmPhoto from "./assets/retail-confirm.jpg";
import {
  BrandSidePreview,
  BusinessLogo,
  getSidePreviewMode,
  resolveSidePreviewVariant,
} from "./BrandSidePreview";

/** Demo signup may prefill a URL; empty = ask, don’t pretend we found one. */
const DEMO_SUGGESTED_URL = "https://swiftfinance.io";

/** Placeholder for the no-website business description (Figma 3510:23406). */
const BUSINESS_DESCRIPTION_PLACEHOLDER =
  "For example: BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store. Popular items include the Starter Succulent Set and Ceramic Planter Duo. We\u2019re open Tuesday\u2013Sunday, 10am\u20136pm.";

const fadeOnly = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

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
  position: ${({ $modal }) => ($modal ? "absolute" : "fixed")};
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: ${({ $modal }) => ($modal ? "42%" : "46vh")};
  min-height: ${({ $modal }) => ($modal ? "0" : "240px")};
  max-height: ${({ $modal }) => ($modal ? "none" : "460px")};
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
    content: "";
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
  background: ${({ theme }) => tone(theme, "canvas")};
  color: ${({ theme }) => tone(theme, "titleFg")};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({ theme }) => theme?.fonts?.system || "system-ui, sans-serif"};

  /* Industry confirm + personalization: top-anchored so the Zendesk mark keeps
     one position while content height changes between and within steps. */
  ${({ $anchorTop, $modal }) =>
    $anchorTop &&
    !$modal &&
    css`
      justify-content: flex-start;
      align-items: center;
      padding: clamp(56px, 10vh, 96px) clamp(24px, 5vw, 80px);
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
  color: ${({ theme }) => tone(theme, "titleFg")};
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
  top: ${({ $modal }) => ($modal ? "12px" : "31px")};
  left: ${({ $modal }) => ($modal ? "12px" : "23px")};
`;

const Stage = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
  /* Welcome: 640 so longer first names (e.g. Christopher) fit line 2. */
  max-width: ${({ $modal, $wide, $welcome, $personalize }) =>
    $modal
      ? "420px"
      : $personalize
        ? "min(1120px, 100%)"
        : $wide
          ? "960px"
          : $welcome
            ? "640px"
            : "480px"};
  display: flex;
  flex-direction: column;
  align-items: ${({ $personalize }) => ($personalize ? "stretch" : "center")};
  gap: ${({ $personalize }) => ($personalize ? "36px" : "16px")};
  margin-top: ${({ $welcome, $modal, $personalize }) =>
    $welcome || $modal || $personalize ? "0" : "clamp(8px, 3vh, 24px)"};
  margin-inline: auto;
  /* Fullscreen: hug content so the page can vertically center the UI. */
  flex: ${({ $welcome, $modal }) => ($welcome && $modal ? 1 : "none")};
  min-height: ${({ $welcome, $modal }) => {
    if (!$welcome) return "auto";
    return $modal ? "400px" : "auto";
  }};
  animation: ${({ $welcome, $personalize }) =>
      $welcome || $personalize ? "none" : fadeIn}
    0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** Screen 1 — welcome title + form. Figma 3482:32129 is a 480px column. */
const WelcomeScene = styled.div`
  position: relative;
  width: 100%;
  flex: ${({ $modal }) => ($modal ? 1 : "none")};
  min-height: ${({ $modal }) => ($modal ? "400px" : "auto")};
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
`;

const TeaserTitle = styled.h1`
  margin: 0;
  width: 100%;
  ${type.h1}
  color: ${({ theme }) => tone(theme, "titleFg")};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

/** Figma 3482:32129 — “Welcome to your trial,” / “{name}”. */
const TitleLine = styled.span`
  display: block;
  max-width: 100%;
  overflow-wrap: break-word;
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
  color: ${({ theme }) => tone(theme, "bodyFg")};
  white-space: nowrap;
  max-width: none;
  overflow: hidden;
  max-height: ${({ $hide }) => ($hide ? "0" : "4.5em")};
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  transform: translateY(${({ $hide }) => ($hide ? "-6px" : "0")});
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
  color: ${({ theme }) => tone(theme, "bodyFg")};
  text-align: center;
  text-wrap: balance;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  max-height: ${({ $show }) => ($show ? "6em" : "0")};
  overflow: hidden;
  transform: translateY(${({ $show }) => ($show ? "0" : "6px")});
  ${({ $show }) =>
    $show &&
    css`
      animation: ${welcomeLift} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
    transform: none;
    max-height: ${({ $show }) => ($show ? "6em" : "0")};
  }
`;

/** Website field — Flora Field owns label→input spacing (Figma 8). */
const WebsiteEnter = styled.div`
  width: 100%;
  display: ${({ $show }) => ($show ? "flex" : "none")};
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  pointer-events: ${({ $show }) => ($show ? "auto" : "none")};
  animation: ${({ $show }) => ($show ? welcomeLift : "none")} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
  }
`;

/** Continue + secondary — Figma gap 12. */
const DecisionBlock = styled.div`
  width: 100%;
  display: ${({ $show }) => ($show ? "flex" : "none")};
  flex-direction: column;
  align-items: center;
  gap: 12px;
  animation: ${({ $show }) => ($show ? welcomeLift : "none")} 0.75s
    cubic-bezier(0.16, 1, 0.3, 1) 0.96s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SkipLink = styled.div`
  display: flex;
  justify-content: center;
`;

/** Prototype-only jump to the personalization-complete (review) screen. */
const PrototypeSkipChip = styled.button`
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 1600;
  margin: 0;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);

  &:hover {
    background: rgba(47, 49, 48, 1);
  }

  &:focus-visible {
    outline: 2px solid #d1f470;
    outline-offset: 2px;
  }
`;

/** Open stack — no card chrome around the generating/review beat. */
const StoryStack = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({ $modal }) => ($modal ? "0" : "0 16px")};
  text-align: center;
`;

const StoryTitle = styled.h1`
  margin: 0;
  ${type.h1}
  color: ${({ theme }) => tone(theme, "titleFg")};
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
  color: ${({ theme }) => tone(theme, "bodyFg")};
  text-wrap: balance;
  /* Keep the line during setup so the columns don't drop when review starts. */
  visibility: ${({ $reserve }) => ($reserve ? "hidden" : "visible")};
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

/** Hold on “Checking your website” long enough to feel like a real scan. */
const WEBSITE_CHECK_MS = 5000;

const CheckingScene = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
  animation: ${cascadeIn} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const CheckingBody = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  width: 100%;
`;

const CheckingStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CheckingTitle = styled.h1`
  margin: 0;
  ${type.lg}
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const CheckingSub = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, "bodyFg")};
`;

const CheckingHost = styled.span`
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: from-font;
`;

/** No-website path — Figma 3510:23406. */
const ManualScene = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 480px;
  margin: 0 auto;
  text-align: center;
  animation: ${cascadeIn} 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ManualIntro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 17px;
  width: 100%;
  text-align: center;
`;

const ManualTitle = styled.h1`
  margin: 0;
  ${type.h1}
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const ManualLead = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const ManualField = styled(Field)`
  width: 100%;
  text-align: left;
`;

const ManualTextarea = styled(Textarea)`
  min-height: 120px;
  resize: vertical;
`;

const ManualActions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

/**
 * Retail industry confirm (Figma 3520:31790) — photo left, decision copy right.
 */
const RetailCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 21px;
  min-width: 0;
  max-width: 481px;
  padding-top: 48px;

  @media (max-width: 640px) {
    padding-top: 0;
  }
`;

const RetailFinding = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const RetailHeadline = styled.h1`
  margin: 0;
  ${type.xl}
  color: ${({ theme }) => tone(theme, "titleFg")};
  text-wrap: balance;
`;

const RetailPhoto = styled.div`
  width: 100%;
  aspect-ratio: 336 / 266;
  max-height: 266px;
  border-radius: 16px;
  overflow: hidden;
  background: ${({ theme }) => tone(theme, "recessed")};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

const RetailBody = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, "bodyFg")};
  text-wrap: pretty;
`;

const RetailActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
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
  color = "foreground.primary",
  label = "Loading",
  decorative = false,
}) {
  return (
    <Spinner
      size={`${size}px`}
      color={color}
      role={decorative ? undefined : "status"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    />
  );
}

/* ---------- Business profile card (customizing beat) ---------- */

/**
 * Customizing beat in real time (ms from setup start). Tuned to feel like a
 * crawler + enrichment + LLM pass, while staying watchable in a demo:
 * pages land over ~8s, brand color → logo → name → blurb → tags fill the
 * side card in parallel, then agent / articles / ticket follow.
 */
const BUILD_TIMELINE = {
  /** Side-card enrichment for a website crawl. */
  brand: {
    wash: 5500,
    logo: 8200,
    identity: 10500,
    blurb: 13800,
    tags: 16200,
  },
  /** Faster path when the trial is built from a pasted description. */
  brandDesc: {
    wash: 0,
    logo: 0,
    identity: 2200,
    blurb: 5500,
    tags: 7800,
  },
  /** Legacy aliases used by the older snapshot card. */
  snapshot: 8200,
  identity: 10500,
  industry: 1800,
  about: 1800,
  crawl: { start: 0, artifacts: [2000, 4500, 7500], done: 9200 },
  agent: { start: 9800, artifacts: [], done: 16000 },
  knowledge: { start: 16500, artifacts: [19000, 22500, 26000], done: 27500 },
  ticket: { start: 28200, artifacts: [], done: 32000 },
  review: 33000,
};

/** Figma 8923:547 / 8919:1397: knowledge → agent → skills → views → ticket. */
const RETAIL_BUILD_TIMELINE = {
  ...BUILD_TIMELINE,
  /** Retail keeps its original first row — no separate crawl step. */
  knowledge: { start: 0, artifacts: [3000, 5500, 8000], done: 10000 },
  agent: { start: 10800, artifacts: [], done: 17000 },
  skills: { start: 18000, artifacts: [20000, 22000, 24000], done: 25500 },
  views: { start: 26500, artifacts: [], done: 29500 },
  ticket: { start: 30500, artifacts: [], done: 34000 },
  review: 35000,
};

/** Which pieces of the brand card have landed at time `t`. */
export function brandRevealAt(t, timeline = BUILD_TIMELINE, fromDescription = false) {
  const brand = fromDescription
    ? timeline.brandDesc || timeline.brand
    : timeline.brand;
  if (!brand) {
    const ready = t >= Math.max(timeline.identity ?? 0, timeline.snapshot ?? 0);
    return { wash: ready, logo: ready, identity: ready, blurb: ready, tags: ready };
  }
  return {
    wash: t >= brand.wash,
    logo: t >= brand.logo,
    identity: t >= brand.identity,
    blurb: t >= brand.blurb,
    tags: t >= brand.tags,
  };
}

const buildTimelineFor = (retail) =>
  retail ? RETAIL_BUILD_TIMELINE : BUILD_TIMELINE;

const BUILD_DONE_MS = Number.MAX_SAFE_INTEGER;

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
  padding: ${({ $modal, $hero }) => ($hero ? "0" : $modal ? "16px" : "24px")};
  border: ${({ theme, $hero }) => ($hero ? "none" : `1px solid ${tone(theme, "border")}`)};
  border-radius: 12px;
  background: ${({ theme }) => tone(theme, "surface")};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
  margin-top: ${({ $flush }) => ($flush ? "0" : "24px")};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: ${({ $hero }) => ($hero ? "396px" : "0")};
`;

const SiteFrame = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => tone(theme, "surface")};
`;

const SiteView = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: ${({ theme }) => tone(theme, "surface")};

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
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 32%;
    background: ${({ theme }) =>
      `linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${tone(theme, "success")} 12%, transparent) 100%)`};
    border-bottom: 1px solid
      ${({ theme }) => `color-mix(in srgb, ${tone(theme, "success")} 40%, transparent)`};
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
  display: ${({ $show }) => ($show ? "inline-flex" : "none")};
  max-width: calc(100% - 24px);
  background-color: ${({ theme }) => tone(theme, "titleFg")};
  color: ${({ theme }) => tone(theme, "onEmphasis")};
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

const BusinessName = styled.h2`
  margin: 16px 0 0;
  ${type.xxl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const BusinessMeta = styled.p`
  margin: 4px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, "labelFg")};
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
  const meta = [profile.host, profile.industry]
    .filter(Boolean)
    .join(" \u00b7 ");
  const host = profile.host || "your website";
  const siteReady = t >= BUILD_TIMELINE.snapshot;
  const identityReady = t >= BUILD_TIMELINE.identity;
  const setupComplete = t >= timeline.review;
  const caption = !siteReady
    ? `Opening ${host}`
    : !setupComplete
      ? "Reading your website to personalize your trial"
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
          {identityReady ? null : (
            <SlotBone data-bone $fill aria-hidden="true" />
          )}
        </LogoSlot>
      ) : (
        logo
      )}

      <RevealSlot $ready={identityReady}>
        <BusinessName>{profile.brand}</BusinessName>
        {identityReady ? null : (
          <SlotBone
            data-bone
            aria-hidden="true"
            style={{ height: 16, width: "48%", marginTop: 8 }}
          />
        )}
      </RevealSlot>
      {meta ? (
        <RevealSlot $ready={identityReady}>
          <BusinessMeta>{meta}</BusinessMeta>
          {identityReady ? null : (
            <SlotBone
              data-bone
              aria-hidden="true"
              style={{ height: 10, width: "70%", marginTop: 2 }}
            />
          )}
        </RevealSlot>
      ) : null}
    </>
  );

  if (!snapshot) return identity;

  return (
    <SiteFrame>
      <SiteView
        $ready={siteReady}
        $scanning={allowScan && siteReady && !setupComplete}
      >
        {!siteReady || !crawlSrc ? (
          <Bone
            style={{
              position: "absolute",
              inset: 0,
              height: "auto",
              borderRadius: 0,
            }}
          />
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
  --ack: ${({ theme }) => tone(theme, "successBorder")};
  --sheen: ${({ theme }) => tone(theme, "successSoft")};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 8px 0 0;
  border-radius: 16px;
  background: ${({ theme }) => tone(theme, "surface")};
  border: 1px solid ${({ theme }) => tone(theme, "border")};
  text-align: left;
  width: 100%;
  min-width: 0;
  ${({ $standalone }) =>
    $standalone &&
    css`
      flex: 0 0 auto;
      min-width: 0;
      height: 100%;
      grid-column: 1;
      grid-row: 1;
      box-sizing: border-box;

      @media (max-width: 640px) {
        grid-column: auto;
        grid-row: auto;
        height: auto;
      }
    `}
  ${({ $complete }) =>
    $complete &&
    css`
      animation: ${panelAck} 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;

      &::after {
        content: "";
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
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid ${({ theme }) => tone(theme, "success")};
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
  color: ${({ theme }) => tone(theme, "titleFg")};

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({ theme, $complete }) => tone(theme, $complete ? "success" : "setup")};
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
  color: ${({ theme }) => tone(theme, "success")};
  animation: ${checkPop} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  ${({ $confirmDelay }) =>
    $confirmDelay !== undefined &&
    css`
      animation: ${checkConfirm} 0.45s cubic-bezier(0.22, 1, 0.36, 1)
        ${$confirmDelay}ms both;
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
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const PanelCount = styled.span`
  ${type.sm}
  color: ${({ theme }) => tone(theme, "labelFg")};
  font-variant-numeric: tabular-nums;
`;

const PersonalList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 8px 16px 8px;
  list-style: none;
  width: 100%;
`;

/** Step row. Dividers sit in the padding so the groups stay even. */
const PersonalRow = styled.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: 16px;
  align-items: ${({ $stacked }) => ($stacked ? "start" : "center")};
  padding: 16px 8px;
  background: transparent;
  border-bottom: 1px solid ${({ theme }) => tone(theme, "borderSubtle")};

  &:last-child {
    border-bottom: none;
  }
`;

const RowBody = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: ${({ $stacked }) => ($stacked ? "1px" : "0")};
`;

const RowTitle = styled.span`
  ${type.md}
  font-weight: ${({ $state }) => ($state === "done" ? 600 : 400)};
  color: ${({ theme, $state }) =>
    $state === "pending" ? tone(theme, "mutedFg") : tone(theme, "titleFg")};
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
    ${({ theme }) => tone(theme, "setup")} 0%,
    ${({ theme }) => tone(theme, "setup")} 42%,
    ${({ theme }) => `color-mix(in srgb, ${tone(theme, "setup")} 72%, white)`}
      50%,
    ${({ theme }) => tone(theme, "setup")} 58%,
    ${({ theme }) => tone(theme, "setup")} 100%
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
    color: ${({ theme }) => tone(theme, "setup")};
    -webkit-text-fill-color: ${({ theme }) => tone(theme, "setup")};
  }
`;

const RowHostLink = styled.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: ${({ theme }) => tone(theme, "link")};
  }
`;

const RowNote = styled.span`
  ${type.sm}
  color: ${({ theme }) => tone(theme, "labelFg")};
  /* Holds its line while loading so the row doesn't grow when it finishes. */
  visibility: ${({ $hidden }) => ($hidden ? "hidden" : "visible")};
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
  color: ${({ theme }) => tone(theme, "success")};

  svg {
    width: 20px;
    height: 20px;
  }
`;

const RowPending = styled.span`
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1.5px solid ${({ theme }) => tone(theme, "mutedFg")};
`;

/** Crawled URLs stay as quiet lines. Article titles are pills. */
const DetailList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const DetailLine = styled.li`
  display: flex;
  align-items: center;
  min-height: 20px;
  ${type.sm}
  line-height: 20px;
`;

const PageLink = styled.a`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ theme }) => tone(theme, "link")};
  text-decoration-line: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;

  &:hover {
    text-decoration-thickness: 2px;
  }
`;

/** Holds the line for a crawled URL before the real link lands. */
const LineBone = styled(Bone)`
  height: 14px;
  width: ${({ $width = "68%" }) => $width};
  max-width: 100%;
  border-radius: 4px;
`;

/**
 * Two fixed lines of article chips (fills the checklist height that used to
 * hold wrapping pills): row 1 = two titles, row 2 = one title + “and more”.
 */
const ChipStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
`;

const ChipRow = styled.div`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: ${({ $more }) => ($more ? "0 0 auto" : "0 1 auto")};
  min-width: ${({ $more }) => ($more ? "auto" : "0")};
  height: 24px;
  padding: ${({ $more }) => ($more ? "0" : "0 10px")};
  border-radius: 999px;
  background: ${({ $more }) => ($more ? "transparent" : "#eae9e8")};
  ${type.sm}
  font-weight: ${({ $more }) => ($more ? 400 : 600)};
  line-height: 16px;
  color: ${({ theme, $more }) =>
    $more ? tone(theme, "labelFg") : tone(theme, "titleFg")};
  white-space: nowrap;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

/** Pill-shaped stand-in for an article chip that has not resolved yet. */
const ChipBone = styled(Bone)`
  flex: 0 1 auto;
  min-width: 48px;
  height: 24px;
  width: ${({ $width }) => `${$width}px`};
  max-width: 200px;
  border-radius: 999px;
`;

const PAGE_BONE_WIDTHS = ["58%", "78%", "64%"];

function chipBoneWidth(text) {
  return Math.min(260, Math.max(128, Math.round(String(text).length * 7.2 + 52)));
}

const ArtifactList = styled.ul`
  display: grid;
  grid-template-columns: ${({ $columns }) =>
    $columns > 1 ? `repeat(${$columns}, minmax(0, 1fr))` : "minmax(0, 1fr)"};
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
  min-height: ${({ $block }) => ($block ? "auto" : "32px")};
  padding: ${({ $block }) => ($block ? "8px 12px" : "6px 12px")};
  border-radius: ${({ $block }) => ($block ? "8px" : "99px")};
  text-align: left;
  ${({ $block }) =>
    $block &&
    css`
      width: 100%;
    `}
  border: 1px solid ${({ theme, $pending }) =>
    $pending ? "transparent" : tone(theme, "border")};
  background: ${({ theme, $pending }) =>
    $pending ? "transparent" : tone(theme, "surface")};
  ${type.sm}
  color: ${({ theme }) => tone(theme, "titleFg")};
  animation: ${({ $pending }) => ($pending ? "none" : cascadeIn)} 0.4s
    cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({ $delay = 0 }) => `${$delay}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ArtifactLabel = styled.span`
  display: flex;
  flex-direction: ${({ $block }) => ($block ? "column" : "row")};
  gap: ${({ $block }) => ($block ? "2px" : "0")};
  visibility: ${({ $hidden }) => ($hidden ? "hidden" : "visible")};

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
  color: ${({ theme }) => tone(theme, "labelFg")};
`;

/** Setup rows for the personalization card (Figma order + copy). */
function buildPersonalItems(profile, retail = false) {
  const host = profile.host || "your website";
  if (retail) {
    return [
      {
        id: "knowledge",
        waiting: `Adding ${host} as a knowledge source`,
        loading: `Adding ${host} as a knowledge source`,
        done: `Added ${host} as a knowledge source`,
        hostParts: {
          waiting: ["Adding", "as a knowledge source"],
          done: ["Added", "as a knowledge source"],
        },
        artifacts: [],
      },
      {
        id: "agent",
        waiting: "Building an AI agent that knows your business",
        loading: "Building an AI agent that knows your business",
        done: "Built an AI agent that knows your business",
        artifacts: [],
      },
      {
        id: "skills",
        waiting: "Creating retail skills for your most common requests",
        loading: "Creating retail skills for your most common requests",
        done: "Created retail skills for your most common requests",
        artifacts: (profile.retailSkills || RETAIL_SKILLS).map((skill) =>
          skill.replace(/[\u201c\u201d"]/g, ""),
        ),
        skillTags: true,
      },
      {
        id: "views",
        waiting: "Giving you relevant views and custom fields",
        loading: "Giving you relevant views and custom fields",
        done: "Gave you relevant views and custom fields",
        artifacts: [],
      },
      {
        id: "ticket",
        waiting: "Creating a sample ticket",
        loading: "Creating a sample ticket",
        done: "Created a sample ticket",
        artifacts: [],
      },
    ];
  }
  /* Figma 3637:5950 / 3637:6849 — no-domain path learns from the pasted
     description instead of crawling a site. */
  const crawlCopy = profile.fromDescription
    ? {
        waiting: "Summarizing your description",
        loading: "Summarizing your description\u2026",
        done: "Summarized your description",
      }
    : {
        waiting: `Reading pages from ${host}\u2026`,
        loading: `Reading pages from ${host}\u2026`,
        done: `Read pages from ${host}`,
      };
  const pages = profile.fromDescription
    ? []
    : (profile.pages || []).slice(0, 3).map((url) => {
        const raw = String(url);
        return {
          text: raw.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          href: /^https?:\/\//i.test(raw) ? raw : `https://${raw}`,
        };
      });
  return [
    {
      id: "crawl",
      ...crawlCopy,
      artifacts: [],
      details: pages,
    },
    {
      id: "agent",
      waiting: "Building an AI agent that knows your business",
      loading: "Building an AI agent that knows your business\u2026",
      done: "Built an AI agent that knows your business",
      artifacts: [],
    },
    {
      id: "knowledge",
      waiting: "Writing knowledge base articles",
      loading: "Writing knowledge base articles\u2026",
      done: "Wrote knowledge base articles",
      /* Two lines: [chip, chip] / [chip, and more] — keeps checklist height. */
      asChips: true,
      details: (profile.articles || []).slice(0, 3).map((article) => ({
        text: article.title,
      })),
      moreLabel: "and more",
      artifacts: [],
    },
    {
      id: "ticket",
      waiting: "Creating a sample ticket",
      loading: "Creating a sample ticket\u2026",
      done: "Created a sample ticket",
      artifacts: [],
    },
  ];
}

/** Row state and how many artifacts have landed at time `t`. */
function itemProgress(id, count, t, timeline = BUILD_TIMELINE) {
  const timing = timeline[id];
  if (t >= timing.done) return { state: "done", revealed: count };
  if (t < timing.start) return { state: "pending", revealed: 0 };
  const revealed = timing.artifacts.filter((at) => t >= at).length;
  return { state: "loading", revealed: Math.min(revealed, count) };
}

function rowLabel(item, state) {
  if (state === "done") return item.done;
  if (state === "loading") return item.loading;
  return item.waiting;
}

/** Row label with the host as a link, e.g. “Added {host} as a knowledge source”. */
function HostLabel({ host, parts }) {
  const [before, after] = parts;
  return (
    <>
      {before}{" "}
      <RowHostLink href={`https://${host}`} target="_blank" rel="noreferrer">
        {host}
      </RowHostLink>
      {after ? ` ${after}` : null}
    </>
  );
}

/** Figma 8923:547 pending skill placeholders (132 / 127 / 210 × 24). */
const SKILL_PLACEHOLDER_WIDTHS = [132, 127, 210];

const SkillList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ $done }) => ($done ? "8px" : "10px")};
  /* 12px in Figma; RowBody already adds 2px. */
  margin-top: 10px;
`;

const SkillPlaceholder = styled.span`
  display: block;
  height: 24px;
  width: ${({ $width }) => `${$width}px`};
  max-width: 100%;
  border-radius: 50px;
  background: ${({ theme }) => tone(theme, "skillPlaceholder")};
`;

const SkillTag = styled(Tag)`
  animation: ${cascadeIn} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** Sits under the checklist on grid row 2, so it never stretches the brand card. */
const PanelCta = styled.div`
  display: flex;
  justify-content: flex-end;
`;

/**
 * Passes children into the personalize grid so the checklist card and brand
 * card share one row (equal height). The CTA sits on row 2 and does not
 * stretch the brand card.
 */
const LeftColumn = styled.div`
  display: contents;
`;

function PersonalizationPanel({
  profile,
  t = BUILD_DONE_MS,
  standalone = false,
  complete = false,
  retail = false,
}) {
  const timeline = buildTimelineFor(retail);
  const host = profile.host || "your website";
  const items = buildPersonalItems(profile, retail).map((item) => ({
    ...item,
    ...itemProgress(
      item.id,
      item.details?.length || item.artifacts.length,
      t,
      timeline,
    ),
  }));
  return (
    <PersonalPanel $standalone={standalone} $complete={complete}>
      <PersonalList>
        {items.map((item, index) => {
          const { state } = item;
          const label = rowLabel(item, state);
          const parts =
            item.hostParts?.[state === "done" ? "done" : "waiting"] ?? null;
          const hasDetails = Boolean(item.details?.length);
          const stacked = hasDetails || item.skillTags;
          return (
            <PersonalRow key={item.id} $state={state} $stacked={stacked}>
              <RowMark>
                {state === "done" ? (
                  <DoneCheck
                    key={complete ? "confirmed" : "done"}
                    $confirmDelay={complete ? 180 + index * 110 : undefined}
                  >
                    <CircleCheckFillIcon aria-label="Done" />
                  </DoneCheck>
                ) : state === "loading" ? (
                  <StatusSpinner
                    size={20}
                    color="foreground.subtle"
                    label={item.loading}
                  />
                ) : (
                  <RowPending aria-hidden="true" />
                )}
              </RowMark>
              <RowBody $stacked={stacked}>
                {state === "loading" ? (
                  <LoaderText role="status" aria-label={label}>
                    {label}
                  </LoaderText>
                ) : (
                  <RowTitle $state={state}>
                    {parts ? <HostLabel host={host} parts={parts} /> : label}
                  </RowTitle>
                )}
                {item.skillTags ? (
                  <SkillList $done={state === "done"}>
                    {item.artifacts.map((skill, i) =>
                      i < item.revealed ? (
                        <SkillTag key={skill} size="large" hue="green">
                          <span>{skill}</span>
                        </SkillTag>
                      ) : (
                        <SkillPlaceholder
                          key={skill}
                          aria-hidden="true"
                          $width={SKILL_PLACEHOLDER_WIDTHS[i] ?? 160}
                        />
                      ),
                    )}
                  </SkillList>
                ) : null}
                {hasDetails ? (
                  item.asChips ? (
                    <ChipStack>
                      <ChipRow>
                        {item.details.slice(0, 2).map((detail, i) =>
                          state !== "pending" && i < item.revealed ? (
                            <Chip key={detail.text} title={detail.text}>
                              <span>{detail.text}</span>
                            </Chip>
                          ) : (
                            <ChipBone
                              key={detail.text}
                              aria-hidden="true"
                              $width={chipBoneWidth(detail.text)}
                            />
                          ),
                        )}
                      </ChipRow>
                      <ChipRow>
                        {item.details.slice(2, 3).map((detail, i) => {
                          const index = i + 2;
                          return state !== "pending" &&
                            index < item.revealed ? (
                            <Chip key={detail.text} title={detail.text}>
                              <span>{detail.text}</span>
                            </Chip>
                          ) : (
                            <ChipBone
                              key={detail.text}
                              aria-hidden="true"
                              $width={chipBoneWidth(detail.text)}
                            />
                          );
                        })}
                        {item.moreLabel &&
                        (state === "done" ||
                          item.revealed >= item.details.length) ? (
                          <Chip $more title={item.moreLabel}>
                            <span>{item.moreLabel}</span>
                          </Chip>
                        ) : null}
                      </ChipRow>
                    </ChipStack>
                  ) : (
                    <DetailList>
                      {item.details.map((detail, i) => (
                        <DetailLine key={detail.text}>
                          {state !== "pending" && i < item.revealed ? (
                            <PageLink
                              href={detail.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {detail.text}
                            </PageLink>
                          ) : (
                            <LineBone
                              aria-hidden="true"
                              $width={PAGE_BONE_WIDTHS[i] ?? "68%"}
                            />
                          )}
                        </DetailLine>
                      ))}
                    </DetailList>
                  )
                ) : null}
              </RowBody>
            </PersonalRow>
          );
        })}
      </PersonalList>
    </PersonalPanel>
  );
}

const PersonalizeScene = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  text-align: left;
`;

/**
 * Fixed 1040px frame shared by industry confirm and personalization, so the
 * Zendesk mark and the left text column never shift between or within steps.
 */
const PersonalizeFrame = styled.div`
  width: 100%;
  /* Retail shares the wide frame with the confirm screen. Swift’s shorter
     checklist uses one centered column, so the snapshot is not a side float. */
  max-width: 1040px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 28px;
`;

/** Content under the mark fades in place; the mark itself stays put. */
const PinnedBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  animation: ${fadeOnly} 0.4s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const PersonalizeIntro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const PersonalizeHeading = styled.h1`
  margin: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  ${type.xl}
  color: ${({ theme }) => tone(theme, "titleFg")};

  svg {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    color: ${({ theme, $done }) =>
      $done ? tone(theme, "success") : tone(theme, "setup")};
  }

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`;

const PersonalizeSub = styled.p`
  margin: 0;
  /* Clears the 30px heading mark and its 8px gap, so the line starts with the title. */
  padding-left: 38px;
  ${type.md}
  color: ${({ theme, $subtle }) => tone(theme, $subtle ? "labelFg" : "bodyFg")};
`;

/**
 * Main column + optional side column. Side width stays reserved for identity /
 * snapshot so the checklist does not jump when the panel arrives.
 */
const PersonalizeColumns = styled.div`
  display: grid;
  grid-template-columns: ${({ $photoLead, $wide }) =>
    $photoLead
      ? "minmax(240px, 336px) minmax(0, 1fr)"
      : $wide
        ? "minmax(0, 510px) 335px"
        : "minmax(0, 510px) 319px"};
  column-gap: ${({ $photoLead }) =>
    $photoLead ? "clamp(24px, 4vw, 60px)" : "40px"};
  row-gap: 16px;
  align-items: stretch;
  justify-content: start;
  width: 100%;

  > * {
    min-width: 0;
  }

  /* Checklist card and brand card share row 1; CTA (if any) is row 2. */
  > ${PersonalPanel} {
    grid-column: 1;
    grid-row: 1;
    height: 100%;
  }

  > aside {
    grid-column: 2;
    grid-row: 1;
    height: 100%;
  }

  > ${PanelCta} {
    grid-column: 1;
    grid-row: 2;
    height: auto;
    justify-self: end;
  }

  /* Phones only: two columns cannot fit a readable checklist. */
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;

    > ${PersonalPanel},
    > aside,
    > ${PanelCta} {
      height: auto;
      grid-column: auto;
      grid-row: auto;
      justify-self: stretch;
    }
  }
`;

function normalizeUrl(raw) {
  return String(raw)
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .split("/")[0];
}

/** Static title — two lines like the frame; soft word entrance only. */
function WelcomeTitle({ firstName, id }) {
  const line1 = ["Welcome", "to", "your", "trial,"];
  const line2 = firstName ? [firstName] : [];

  let delay = 420;
  const renderWords = (words) =>
    words.map((word, i) => {
      const wordDelay = delay;
      delay += 70;
      return (
        <TitleWord key={`${word}-${i}`} $delay={wordDelay}>
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </TitleWord>
      );
    });

  return (
    <TeaserTitle id={id}>
      <TitleLine>{renderWords(line1)}</TitleLine>
      {line2.length ? <TitleLine>{renderWords(line2)}</TitleLine> : null}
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
  presentation = "fullscreen",
  /** `retail` prefills a retail demo site and exercises the industry fork. */
  flow = "default",
  /** URL from signup / CRM. Empty/null → ask; set → “found this for you”. */
  suggestedWebsiteUrl,
  /** Primary CTA on the review step (V13: Try your sample ticket). */
  reviewCtaLabel = "Test your AI agent",
  /** Prototype-only: show a skip control that jumps to the ready / review screen. */
  enablePrototypeSkip = false,
}) {
  const isRetailFlow = flow === "retail";
  const storyboard =
    typeof window !== "undefined"
      ? getStoryboardFrameFromSearch(window.location.search)?.onboarding
      : null;
  const freeze = Boolean(storyboard);
  const sidePreviewMode = getSidePreviewMode(
    typeof window !== "undefined" ? window.location.search : "",
    storyboard?.sidePreview,
  );
  const resolvedSuggestedUrl =
    suggestedWebsiteUrl !== undefined
      ? suggestedWebsiteUrl
      : isRetailFlow
        ? RETAIL_DEMO_URL
        : DEMO_SUGGESTED_URL;
  const isModal = presentation === "modal";
  const hasSuggestedUrl = Boolean(
    resolvedSuggestedUrl && normalizeUrl(resolvedSuggestedUrl),
  );
  // welcome | manual-business | checking | industry-confirm | generating | review
  const [step, setStep] = useState(storyboard?.step || "welcome");
  const [showSubline, setShowSubline] = useState(
    freeze ? Boolean(storyboard?.showSubline) : false,
  );
  const [showWebsite, setShowWebsite] = useState(
    freeze ? Boolean(storyboard?.showWebsite) : true,
  );
  const [websiteUrl, setWebsiteUrl] = useState(() => {
    if (storyboard?.fromDescription) return "";
    const host = normalizeUrl(resolvedSuggestedUrl || DEMO_SUGGESTED_URL);
    return host ? `https://${host}` : "";
  });
  const [retailAccepted, setRetailAccepted] = useState(() => {
    if (!freeze || !isRetailFlow) return null;
    // Storyboard: retail checklist only after the industry fork is decided.
    if (storyboard?.step === "generating" || storyboard?.step === "review") {
      return true;
    }
    return null;
  });
  /** Elapsed ms on the customizing beat; drives BUILD_TIMELINE. */
  const [buildMs, setBuildMs] = useState(
    typeof storyboard?.buildMs === "number" ? storyboard.buildMs : 0,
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

  const [description, setDescription] = useState(
    typeof storyboard?.businessDescription === "string"
      ? storyboard.businessDescription
      : "",
  );
  const profile = useMemo(() => {
    const host = normalizeUrl(websiteUrl);
    if (host) {
      const next = buildDomainProfile(host);
      // Retail entry forces the industry fork even if heuristics miss the host.
      if (isRetailFlow) return { ...next, isRetail: true, industry: "Retail" };
      return next;
    }
    if (description.trim()) {
      return buildDescriptionProfile(description);
    }
    // No URL yet — keep welcome copy generic (don’t invent a brand).
    return {
      ...buildDomainProfile("example.com"),
      brand: "",
      userName: "there",
      host: "",
      isRetail: isRetailFlow,
      fromDescription: false,
    };
  }, [websiteUrl, isRetailFlow, description]);
  const [manualDescription, setManualDescription] = useState(
    typeof storyboard?.manualDescription === "string"
      ? storyboard.manualDescription
      : "",
  );
  const [manualError, setManualError] = useState(
    () => storyboard?.descriptionError || null,
  );
  const firstName = profile.userName === "there" ? null : profile.userName;
  const retailSetup = Boolean(retailAccepted);
  const timeline = buildTimelineFor(retailSetup);
  const brandTheme = profile.brandTheme;
  const crawlSrc = brandTheme?.useAssets ? brandTheme.cover : null;
  const logoSrc = brandTheme?.useAssets ? brandTheme.logo : null;

  // Live welcome opens on the title and the website form. Storyboard frames
  // still freeze the earlier title-only and loading beats.
  useEffect(() => {
    if (freeze) return undefined;
    if (step !== "welcome") return undefined;
    welcomeIntroDone.current = true;
    setShowSubline(false);
    setShowWebsite(true);
    return undefined;
  }, [step, freeze]);

  // One clock for the whole customizing beat, then review. Retail confirmation
  // happens before this clock starts, so scanning begins only after the choice.
  useEffect(() => {
    if (freeze || holdBuild) return undefined;
    if (step !== "generating") return undefined;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setBuildMs(BUILD_DONE_MS);
      const t = window.setTimeout(() => setStep("review"), 600);
      return () => window.clearTimeout(t);
    }
    const startedAt = performance.now() - resumeFromRef.current;
    setBuildMs(resumeFromRef.current);
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setBuildMs(elapsed);
      if (elapsed >= timeline.review) {
        window.clearInterval(tick);
        setStep("review");
      }
    }, 100);
    return () => window.clearInterval(tick);
  }, [step, freeze, holdBuild, timeline]);

  useEffect(() => {
    if (freeze || step !== "checking") return undefined;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => {
      if (profile.isRetail) {
        setStep("industry-confirm");
        return;
      }
      resumeFromRef.current = 0;
      setHoldBuild(false);
      setBuildMs(0);
      setAllowScan(true);
      setStep("generating");
    }, prefersReduced ? 600 : WEBSITE_CHECK_MS);
    return () => window.clearTimeout(t);
  }, [step, freeze, profile.isRetail]);

  const beginWorkspaceSetup = (fromMs = 0) => {
    resumeFromRef.current = fromMs;
    setHoldBuild(false);
    setBuildMs(fromMs);
    setAllowScan(fromMs === 0);
    setStep("generating");
  };

  /** Jump straight to “Your trial is ready” with finished personalization state. */
  const skipToPersonalizationComplete = () => {
    let host = normalizeUrl(websiteUrl);
    if (!host && !description.trim()) {
      host = normalizeUrl(DEMO_SUGGESTED_URL);
      if (host) {
        setWebsiteUrl(`https://${host}`);
        const next = buildDomainProfile(host);
        setDescription(next.description);
      }
    }
    if (profile.isRetail && retailAccepted == null) {
      setRetailAccepted(true);
    }
    setHoldBuild(true);
    setBuildMs(BUILD_DONE_MS);
    setAllowScan(false);
    setStep("review");
  };

  const goBack = () => {
    if (step === "review") {
      setHoldBuild(true);
      setBuildMs(BUILD_DONE_MS);
      setStep("generating");
      return;
    }
    if (step === "manual-business") {
      setStep("welcome");
      return;
    }
    if (
      step === "generating" ||
      step === "industry-confirm" ||
      step === "checking"
    ) {
      setHoldBuild(false);
      setBuildMs(0);
      setRetailAccepted(null);
      setStep("welcome");
    }
  };

  const startGenerating = () => {
    const host = normalizeUrl(websiteUrl);
    if (!host) return;
    const nextProfile = buildDomainProfile(host);
    setWebsiteUrl(host);
    setDescription(nextProfile.description);
    setRetailAccepted(null);
    setBuildMs(0);
    setAllowScan(true);
    resumeFromRef.current = 0;
    setHoldBuild(false);
    /* Figma 3637:5950 — no separate "Checking your website" interstitial;
       the first personalization row ("Reading pages from…") carries that
       beat instead. Retail still forks to the industry confirm first. */
    setStep(nextProfile.isRetail || isRetailFlow ? "industry-confirm" : "generating");
  };

  const openManualBusiness = () => {
    setManualDescription("");
    setManualError(null);
    setStep("manual-business");
  };

  const startFromManualBusiness = () => {
    const next = manualDescription.trim();
    if (!next) return;
    const check = assessBusinessDescription(next);
    if (!check.ok) {
      setManualError(check.reason);
      return;
    }
    setManualError(null);
    setWebsiteUrl("");
    setDescription(next);
    setRetailAccepted(null);

    /* Local checks passed — simulate a later LLM / policy review. If it
       rejects, bounce back to the form after a short “reviewing” beat so the
       error reads as post-approval, not instant field validation. */
    const reviewed = reviewBusinessDescription(next);
    if (!reviewed.ok) {
      setStep("generating");
      setBuildMs(0);
      setAllowScan(true);
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(
        () => {
          setHoldBuild(false);
          setBuildMs(0);
          setStep("manual-business");
          setManualError(reviewed.reason);
        },
        prefersReduced ? 400 : 1400,
      );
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
      flow: retailAccepted ? "retail" : "default",
    });
  };

  const onWelcome = step === "welcome";
  const onManualBusiness = step === "manual-business";
  const onIndustryFork = step === "industry-confirm";
  const showSetupFeed = step === "generating" || step === "review";
  const pinnedLayout = !isModal && (onIndustryFork || showSetupFeed);
  const buildT = step === "review" ? BUILD_DONE_MS : buildMs;
  const siteInputId = isModal ? "v12-1-site" : "v12-site";
  const manualInputId = isModal ? "v12-1-manual" : "v12-manual";

  const flowUi = (
    <Page
      $modal={isModal}
      $anchorTop={pinnedLayout}
      role={isModal ? "dialog" : undefined}
      aria-modal={isModal ? true : undefined}
      aria-labelledby={isModal ? "v12-onboarding-title" : undefined}
    >
      <BottomGlow $modal={isModal} $swell={step === "review"} />
      {enablePrototypeSkip && step !== "review" ? (
        <PrototypeSkipChip type="button" onClick={skipToPersonalizationComplete}>
          Skip to personalization complete
        </PrototypeSkipChip>
      ) : null}
      {step !== "welcome" ? (
        <BackButton
          $modal={isModal}
          onClick={goBack}
          aria-label="Back"
          size="small"
        >
          <ChevronLeftIcon />
        </BackButton>
      ) : null}

      <Stage
        $welcome={onWelcome || onManualBusiness}
        $modal={isModal}
        $personalize={pinnedLayout}
        $wide={onIndustryFork}
        key={step === "generating" || step === "review" ? "build" : step}
      >
        {step === "welcome" && (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $modal={isModal}>
              <BrandMark $modal={isModal}>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>

              <TitleCluster>
                <WelcomeTitle id="v12-onboarding-title" firstName={firstName} />
                {showWebsite ? (
                  <LeadLine $show>
                    Just add your website to automatically customize your trial
                    with an AI agent, knowledge articles, and sample tickets
                    for businesses like yours.
                  </LeadLine>
                ) : null}
                {showSubline && !showWebsite ? (
                  <>
                    <TeaserSub>
                      {hasSuggestedUrl && profile.brand
                        ? `We\u2019ll customize your trial for ${profile.brand}.`
                        : "We\u2019ll customize your trial with an agent and knowledge."}
                    </TeaserSub>
                    <TeaserSpinnerSlot aria-hidden="true">
                      <Spinner size="22px" />
                    </TeaserSpinnerSlot>
                  </>
                ) : null}
              </TitleCluster>

              <WebsiteEnter $show={showWebsite}>
                <Field>
                  <Field.Label htmlFor={siteInputId}>
                    {hasSuggestedUrl
                      ? "Enter your website"
                      : "Your website"}
                  </Field.Label>
                  <Input
                    id={siteInputId}
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://swiftfinance.io"
                    autoFocus={showWebsite}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && normalizeUrl(websiteUrl)) {
                        startGenerating();
                      }
                    }}
                  />
                </Field>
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
                  <Button isBasic onClick={openManualBusiness}>
                    Continue without a website
                  </Button>
                </SkipLink>
              </DecisionBlock>
            </TeaserBlock>
          </WelcomeScene>
        )}

        {step === "manual-business" && (
          <ManualScene>
            <BrandMark>
              <ZendeskIcon role="img" aria-label="Zendesk" />
            </BrandMark>
            <ManualIntro>
              <ManualTitle id="v12-onboarding-title">
                {manualError
                  ? (DESCRIPTION_ERROR_COPY[manualError] ||
                      DESCRIPTION_ERROR_COPY.insufficient).title
                  : "Tell us about your business"}
              </ManualTitle>
              <ManualLead>
                We&rsquo;ll use this to set up your trial and help your AI agent
                answer customers.
              </ManualLead>
            </ManualIntro>
            <ManualField>
              <Field.Label htmlFor={manualInputId}>
                Enter 3-5 sentences about what your business does.
              </Field.Label>
              <ManualTextarea
                id={manualInputId}
                value={manualDescription}
                validation={manualError ? "error" : undefined}
                onChange={(e) => {
                  setManualDescription(e.target.value);
                  if (manualError) setManualError(null);
                }}
                placeholder={BUSINESS_DESCRIPTION_PLACEHOLDER}
                minRows={4}
                autoFocus
              />
              {manualError ? (
                <Field.Message validation="error" role="alert">
                  {(DESCRIPTION_ERROR_COPY[manualError] ||
                    DESCRIPTION_ERROR_COPY.insufficient).message}
                </Field.Message>
              ) : null}
            </ManualField>
            <ManualActions>
              <Button
                isPrimary
                isStretched
                disabled={!manualDescription.trim()}
                onClick={startFromManualBusiness}
              >
                {manualError ? "Try again" : "Next"}
              </Button>
              <Button isBasic onClick={() => setStep("welcome")}>
                Go back
              </Button>
            </ManualActions>
          </ManualScene>
        )}

        {step === "checking" && (
          <CheckingScene role="status" aria-live="polite">
            <BrandMark>
              <ZendeskIcon role="img" aria-label="Zendesk" />
            </BrandMark>
            <CheckingBody>
              <CheckingStatus>
                <Spinner size="24px" delayMS={0} />
                <CheckingTitle id="v12-onboarding-title">
                  Checking your website
                </CheckingTitle>
              </CheckingStatus>
              <CheckingSub>
                Reading{" "}
                <CheckingHost>{normalizeUrl(websiteUrl)}</CheckingHost> to see
                what your business does.
              </CheckingSub>
            </CheckingBody>
          </CheckingScene>
        )}

        {step === "industry-confirm" && (
          <PersonalizeScene>
            <PersonalizeFrame>
              <BrandMark>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>

              <PinnedBody>
                <PersonalizeColumns $photoLead>
                  <RetailPhoto>
                    <img
                      src={retailConfirmPhoto}
                      alt=""
                      width={336}
                      height={266}
                    />
                  </RetailPhoto>

                  <RetailCopy>
                    <RetailFinding>
                      <RetailHeadline id="v12-onboarding-title">
                        Based on your website, your business is in retail. Does
                        that sound right?
                      </RetailHeadline>
                      <RetailBody>
                        If so, Zendesk can automate returns, order tracking, and
                        other common requests.
                      </RetailBody>
                    </RetailFinding>
                    <RetailActions>
                      <Button isPrimary onClick={confirmRetail}>
                        Set up for retail
                      </Button>
                      <Button isBasic onClick={skipRetailSetup}>
                        Skip customization
                      </Button>
                    </RetailActions>
                  </RetailCopy>
                </PersonalizeColumns>
              </PinnedBody>
            </PersonalizeFrame>
          </PersonalizeScene>
        )}

        {(step === "generating" || step === "review") && (
          <PersonalizeScene>
            <PersonalizeFrame>
              <BrandMark>
                <ZendeskIcon role="img" aria-label="Zendesk" />
              </BrandMark>

              <PinnedBody>
                <PersonalizeIntro>
                  {retailSetup ? (
                    <>
                      <PersonalizeHeading id="v12-onboarding-title" $done={step === "review"}>
                        {step === "review" ? (
                          <CircleCheckFillIcon aria-hidden="true" />
                        ) : (
                          <SparkleFillIcon aria-hidden="true" />
                        )}
                        <span>
                          {step === "review"
                            ? "Your trial is ready"
                            : profile.brand
                              ? `Customizing your trial for ${profile.brand}`
                              : "Customizing your trial"}
                        </span>
                      </PersonalizeHeading>
                      <PersonalizeSub $subtle>
                        {step === "review"
                          ? "See how Zendesk delivers faster resolutions and better outcomes."
                          : "It\u2019ll take a minute to get content from your website."}
                      </PersonalizeSub>
                    </>
                  ) : (
                    <>
                      <PersonalizeHeading id="v12-onboarding-title" $done={step === "review"}>
                        {step === "review" ? (
                          <CircleCheckFillIcon aria-hidden="true" />
                        ) : (
                          <SparkleFillIcon aria-hidden="true" />
                        )}
                        <span>
                          {step === "review"
                            ? "Your trial is ready"
                            : "Customizing your trial"}
                        </span>
                      </PersonalizeHeading>
                      <PersonalizeSub>
                        {step === "review"
                          ? "See how Zendesk delivers faster resolutions and better outcomes."
                          : profile.fromDescription
                            ? "This takes about a minute. Everything is based on your description."
                            : "It\u2019ll take a minute to get content from your website."}
                      </PersonalizeSub>
                    </>
                  )}
                </PersonalizeIntro>

                <PersonalizeColumns
                  $retail={retailSetup}
                  $wide={Boolean(profile.fromDescription)}
                >
                  <LeftColumn>
                    <PersonalizationPanel
                      profile={profile}
                      t={buildT}
                      standalone
                      complete={step === "review"}
                      retail={retailSetup}
                    />
                    {step === "review" ? (
                      <PanelCta>
                        <Button isPrimary onClick={finishOnboarding}>
                          {reviewCtaLabel}
                        </Button>
                      </PanelCta>
                    ) : null}
                  </LeftColumn>
                  <BrandSidePreview
                    profile={profile}
                    logoSrc={logoSrc}
                    faviconSrc={logoSrc}
                    brandTheme={brandTheme}
                    retail={retailSetup}
                    variant={resolveSidePreviewVariant(sidePreviewMode, profile)}
                    reveal={brandRevealAt(
                      buildT,
                      timeline,
                      Boolean(profile.fromDescription),
                    )}
                  />
                </PersonalizeColumns>
              </PinnedBody>
            </PersonalizeFrame>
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
