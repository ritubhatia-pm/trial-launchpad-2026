import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import ZendeskIcon from '@zendeskgarden/svg-icons/src/16/zendesk-stroke.svg?react';
import CheckCircleIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import aiGlow from '../assets/v11-ai-glow.svg';
import {
  buildDomainProfile,
  RETAIL_DEMO_URL,
  RETAIL_SETUP_PHASES,
  RETAIL_SKILLS,
} from './domainProfile';
import CheckDoubleIcon from '@zendeskgarden/svg-icons/src/16/check-double-stroke.svg?react';

const palette = PALETTE;

/** Light Flora palette — same feel as prior v11, story interaction pattern. */
const flora = {
  canvas: '#f4f5f5',
  surface: '#ffffff',
  titleFg: '#2f3941',
  bodyFg: '#5c6970',
  labelFg: '#68737d',
  emphasis: '#2f3130',
  link: '#1f73b7',
  border: '#d8dcde',
  logoFg: '#03363d',
  success: '#037f52',
  successSoft: '#eef8f1',
  successBorder: '#c8e6d4',
  glow: 'rgba(3, 54, 61, 0.1)',
  glowAccent: 'rgba(31, 115, 183, 0.12)',
  cardShadow: '0 12px 40px rgba(10, 13, 14, 0.1)',
};

/** Gap between ~30s setup phases (each phase carries its own `ms`). */
const PHASE_GAP_MS = 400;

/** Demo signup may prefill a URL; empty = ask, don’t pretend we found one. */
const DEMO_SUGGESTED_URL = 'swiftfinance.io';

/** Brief crawl pause before industry confirm (retail detection beat). */
const RETAIL_DETECT_MS = 2200;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const glowPulse = keyframes`
  0%, 100% { opacity: 0.7; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.03); }
`;

const shimmer = keyframes`
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;

const ringSpin = keyframes`
  to { transform: rotate(360deg); }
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

/** Soft word-by-word entrance for the welcome title. */
const wordRise = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.55em);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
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
  background: ${flora.canvas};
  color: ${flora.titleFg};
  position: relative;
  overflow: hidden;
  font-family: ${({ theme }) => theme?.fonts?.system || 'system-ui, sans-serif'};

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

/** Figma AI/Glow — large mint orb; center on the bottom edge = half visible. */
const BottomGlow = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  z-index: 0;
  /* Keep the large scale; 50% Y shift hides the lower half below the fold. */
  width: min(1400px, 175vw);
  height: min(1400px, 175vw);
  transform: translate(-50%, 50%);
  opacity: 1;
  pointer-events: none;
  user-select: none;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${({ $modal }) =>
    $modal &&
    css`
      width: min(640px, 160%);
      height: min(640px, 160%);
      transform: translate(-50%, 50%);
      opacity: 0.95;
    `}
`;

const BrandMark = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${flora.logoFg};
  padding: ${({ $modal, $hide }) =>
    $hide ? '0' : $modal ? '0 0 8px' : '0 0 16px'};
  flex-shrink: 0;
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  max-height: ${({ $hide }) => ($hide ? '0' : '48px')};
  overflow: hidden;
  transition: opacity 0.35s ease, max-height 0.4s ease, padding 0.4s ease;

  svg {
    width: ${({ $modal }) => ($modal ? '20px' : '24px')};
    height: ${({ $modal }) => ($modal ? '20px' : '24px')};
  }

  span {
    font-size: ${({ $modal }) => ($modal ? '13px' : '15px')};
  }
`;

const BrandWord = styled.span`
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${flora.bodyFg};
`;

const Stage = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: ${({ $modal }) => ($modal ? '420px' : '600px')};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ $modal }) => ($modal ? '12px' : '20px')};
  margin-top: ${({ $welcome, $modal }) =>
    $welcome || $modal ? '0' : 'clamp(8px, 3vh, 24px)'};
  /* Fullscreen: hug content so the page can vertically center the UI.
     Modal: keep the taller welcome stage for the lift animation. */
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
  /* Room for absolute title morph + cascading form beneath. */
  min-height: ${({ $modal, $lifted }) => {
    if ($modal) return $lifted ? '440px' : '400px';
    return $lifted ? 'min(580px, calc(100dvh - 100px))' : 'min(520px, 62vh)';
  }};
  display: flex;
  flex-direction: column;
  transition: min-height 0.9s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/**
 * Stays mid-screen for the whole welcome beat —
 * hero holds center, then shrinks in place (does not fly to the top).
 */
const TeaserBlock = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-sizing: border-box;
  padding: 0 12px;
  width: ${({ $lifted }) => ($lifted ? 'min(100%, 600px)' : 'max-content')};
  max-width: calc(100% - 24px);
  gap: ${({ $lifted }) => ($lifted ? '0' : '18px')};
  transform: translate(-50%, -50%);
  transition:
    width 1.35s cubic-bezier(0.22, 1, 0.36, 1),
    gap 0.55s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TitleCluster = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const TeaserMark = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${flora.surface};
  border: 1px solid ${flora.border};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  color: ${flora.logoFg};
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  max-height: ${({ $hide }) => ($hide ? '0' : '64px')};
  margin-bottom: ${({ $hide }) => ($hide ? '0' : '10px')};
  transform: scale(${({ $hide }) => ($hide ? 0.7 : 1)});
  overflow: hidden;
  visibility: ${({ $hide }) => ($hide ? 'hidden' : 'visible')};
  pointer-events: none;
  border-color: ${({ $hide }) => ($hide ? 'transparent' : flora.border)};
  transition:
    opacity 0.3s ease,
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    max-height 0.4s ease,
    margin-bottom 0.4s ease,
    visibility 0s linear ${({ $hide }) => ($hide ? '0.3s' : '0s')};

  svg {
    width: 26px;
    height: 26px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TeaserTitle = styled.h1`
  margin: 0;
  /* Single line hero → compact page title; same node morphs. */
  white-space: nowrap;
  font-size: ${({ $lifted }) =>
    $lifted ? 'clamp(22px, 3.4vw, 26px)' : 'clamp(28px, 4.6vw, 40px)'};
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: ${({ $lifted }) => ($lifted ? '-0.025em' : '-0.035em')};
  color: ${flora.titleFg};
  transition:
    font-size 1.35s cubic-bezier(0.22, 1, 0.36, 1),
    letter-spacing 1.35s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 380px) {
    white-space: normal;
    text-wrap: balance;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TitleWord = styled.span`
  display: inline-block;
  animation: ${wordRise} 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({ $delay }) => `${$delay}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const TeaserSub = styled.p`
  margin: 0;
  font-size: 17px;
  line-height: 1.4;
  color: ${flora.bodyFg};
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

const TeaserSpinner = styled.span`
  display: block;
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid ${flora.border};
  border-top-color: ${flora.logoFg};
  animation: ${ringSpin} 0.85s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** Description that settles under the morphing title. */
const LeadLine = styled.p`
  margin: ${({ $show }) => ($show ? '6px 0 0' : '0')};
  max-width: ${({ $modal }) => ($modal ? '48ch' : '56ch')};
  font-size: ${({ $modal }) => ($modal ? '13px' : '15px')};
  line-height: ${({ $modal }) => ($modal ? '18px' : '22px')};
  color: ${flora.bodyFg};
  text-align: center;
  text-wrap: balance;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  max-height: ${({ $show }) => ($show ? '4.5em' : '0')};
  overflow: hidden;
  transform: translateY(${({ $show }) => ($show ? '0' : '8px')});
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.45s,
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.4s,
    max-height 0.65s ease 0.3s,
    margin 0.5s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
    transform: none;
    max-height: ${({ $show }) => ($show ? '4.5em' : '0')};
  }
`;

const WebsiteEnter = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  margin-top: ${({ $show, $modal }) =>
    $show ? ($modal ? '14px' : '18px') : '0'};
  pointer-events: ${({ $show }) => ($show ? 'auto' : 'none')};

  > * {
    opacity: 0;
    transform: translateY(16px);
  }

  ${({ $show }) =>
    $show &&
    css`
      > * {
        animation: ${cascadeIn} 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      > *:nth-child(1) {
        animation-delay: 0.55s;
      }
      > *:nth-child(2) {
        animation-delay: 0.75s;
      }
      > *:nth-child(3) {
        animation-delay: 0.95s;
      }
      > *:nth-child(4) {
        animation-delay: 1.1s;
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

/** Open stack — no card chrome around the generating/review beat. */
const StoryStack = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: ${({ $modal }) => ($modal ? '8px 4px 4px' : '8px 0 0')};
  text-align: center;
`;

const StoryTitle = styled.h1`
  margin: ${({ $modal }) => ($modal ? '0 0 6px' : '0 0 12px')};
  font-size: ${({ $modal }) => ($modal ? '20px' : 'clamp(22px, 3.4vw, 28px)')};
  line-height: 1.25;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${flora.titleFg};
  text-wrap: balance;
`;

const StoryBody = styled.p`
  margin: ${({ $modal }) => ($modal ? '0 auto 12px' : '0 auto 20px')};
  max-width: ${({ $modal }) => ($modal ? '38ch' : '44ch')};
  font-size: ${({ $modal }) => ($modal ? '13px' : '15px')};
  line-height: ${({ $modal }) => ($modal ? '18px' : '22px')};
  color: ${flora.bodyFg};
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  margin-bottom: ${({ $modal }) => ($modal ? '16px' : '18px')};
`;

const TextInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  height: ${({ $modal }) => ($modal ? '48px' : '52px')};
  padding: 0 14px;
  border-radius: ${({ $modal }) => ($modal ? '12px' : '14px')};
  border: 1px solid ${flora.border};
  background: ${flora.surface};
  color: ${flora.titleFg};
  font-family: inherit;
  font-size: ${({ $modal }) => ($modal ? '15px' : '16px')};
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${flora.labelFg};
  }

  &:focus {
    border-color: ${flora.link};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }
`;

const Actions = styled.div`
  display: flex;
  gap: ${({ $modal }) => ($modal ? '10px' : '12px')};
  flex-wrap: wrap;
`;

const Btn = styled.button`
  flex: 1;
  min-width: 120px;
  min-height: ${({ $modal }) => ($modal ? '40px' : '48px')};
  padding: 0 16px;
  border-radius: 99px;
  border: none;
  font-family: inherit;
  font-size: ${({ $modal }) => ($modal ? '14px' : '15px')};
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, background 0.15s ease, opacity 0.15s ease;

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const PrimaryBtn = styled(Btn)`
  background: ${flora.emphasis};
  color: ${palette.white};

  &:hover:not(:disabled) {
    background: #1f2120;
  }
`;

const SkipBtn = styled(Btn)`
  flex: 0 0 auto;
  min-width: 0;
  background: transparent;
  color: ${flora.link};

  &:hover:not(:disabled) {
    background: rgba(31, 115, 183, 0.08);
  }
`;

/** Confirm / skip row — matches Figma action footer (link left, primary right). */
const ActionFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  max-width: ${({ $modal }) => ($modal ? '100%' : '600px')};
  margin-top: ${({ $modal }) => ($modal ? '16px' : '20px')};
  padding: 11px 0 10px;
  box-sizing: border-box;
`;

const FooterLink = styled.button`
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: ${({ $modal }) => ($modal ? '14px' : '15px')};
  font-weight: 600;
  color: ${flora.link};
  cursor: pointer;
  text-align: left;

  &:hover {
    text-decoration: underline;
  }
`;

const FooterPrimary = styled.button`
  flex-shrink: 0;
  min-height: ${({ $modal }) => ($modal ? '40px' : '48px')};
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${flora.emphasis};
  color: ${palette.white};
  font-family: inherit;
  font-size: ${({ $modal }) => ($modal ? '14px' : '15px')};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #1f2120;
  }
`;

const DetectPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 24px auto 0;
  padding: 8px 14px;
  border-radius: 99px;
  background: ${flora.successSoft};
  border: 1px solid ${flora.successBorder};
  color: ${flora.success};
  font-size: 13px;
  font-weight: 600;
`;

const RetailSkillList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  max-width: 420px;
  margin: 10px auto 0;
  padding: 0;
  list-style: none;
  text-align: left;
`;

const RetailSkillItem = styled.li`
  font-size: 13px;
  line-height: 18px;
  font-style: italic;
  color: ${flora.bodyFg};
`;

const RetailProgress = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  text-align: left;
`;

const RetailProgressItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  color: ${flora.success};

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 1px;
  }

  strong {
    font-weight: 700;
    color: ${flora.titleFg};
  }
`;

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: 8px 14px;
  border-radius: 99px;
  background: ${flora.successSoft};
  border: 1px solid ${flora.successBorder};
  color: ${flora.success};
  font-size: 13px;
  font-weight: 600;
`;

/** Shared bottom slot for in-progress activity and completion statuses. */
const StatusSlot = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  min-height: ${({ $modal }) => ($modal ? '32px' : '36px')};
  margin-top: 2px;
`;

const Spark = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
  animation: ${glowPulse} 1.6s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const KnowledgeCard = styled.div`
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid ${flora.border};
  background: ${flora.surface};
  margin-bottom: ${({ $modal }) => ($modal ? '10px' : '14px')};
  text-align: left;
`;

const Bone = styled.span`
  display: block;
  border-radius: 6px;
  background: linear-gradient(90deg, #e8ebed 0%, #f4f5f5 40%, #e8ebed 80%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.35s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background: #e8ebed;
  }
`;

const ProfileShell = styled.div`
  padding: ${({ $modal }) => ($modal ? '14px' : '18px')};
  display: flex;
  flex-direction: column;
  gap: ${({ $modal }) => ($modal ? '14px' : '18px')};
  background: ${flora.surface};
  color: ${flora.titleFg};
  text-align: left;
`;

const Handshake = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ $modal }) => ($modal ? '10px' : '12px')};
`;

const ZendeskMark = styled.span`
  width: ${({ $modal }) => ($modal ? '40px' : '48px')};
  height: ${({ $modal }) => ($modal ? '40px' : '48px')};
  border-radius: ${({ $modal }) => ($modal ? '10px' : '12px')};
  background: ${flora.logoFg};
  color: ${palette.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${({ $modal }) => ($modal ? '18px' : '22px')};
    height: ${({ $modal }) => ($modal ? '18px' : '22px')};
  }
`;

const PairX = styled.span`
  font-size: ${({ $modal }) => ($modal ? '13px' : '15px')};
  font-weight: 600;
  color: ${flora.labelFg};
  opacity: 0.75;
`;

const CustomerMark = styled.span`
  width: ${({ $modal }) => ($modal ? '40px' : '48px')};
  height: ${({ $modal }) => ($modal ? '40px' : '48px')};
  border-radius: 50%;
  background: ${({ $accent }) => $accent || flora.emphasis};
  color: ${palette.white};
  font-size: ${({ $modal }) => ($modal ? '14px' : '16px')};
  font-weight: 700;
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
  font-size: ${({ $modal }) => ($modal ? '15px' : '17px')};
  font-weight: 600;
  color: ${flora.titleFg};
  min-width: 0;
`;

const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const LightLabel = styled.label`
  font-size: 11px;
  font-weight: 600;
  color: ${flora.labelFg};
`;

const DescArea = styled.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: ${({ $modal }) => ($modal ? '88px' : '110px')};
  padding: 10px 12px;
  border: 1px solid ${flora.border};
  border-radius: 10px;
  background: ${flora.surface};
  color: ${flora.titleFg};
  font-family: inherit;
  font-size: 13px;
  line-height: 18px;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: ${flora.link};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }
`;

const CrawlPanel = styled.div`
  position: relative;
  height: ${({ $modal }) => ($modal ? '140px' : '180px')};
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
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: calc(100% - 24px);
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(23, 26, 28, 0.78);
  color: ${palette.white};
  font-size: 12px;
  font-weight: 600;
`;

/** Compact completion checklist — shown once on review. */
const ReadyStrip = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 14px;
  margin: 0 0 4px;
  padding: 0;
  list-style: none;
`;

const ReadyItem = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${flora.success};
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
  }
`;

/** Confirm prompt above the website field (no card chrome). */
const SitePrompt = styled.p`
  margin: 0 0 ${({ $modal }) => ($modal ? '12px' : '14px')};
  font-size: ${({ $modal }) => ($modal ? '14px' : '16px')};
  line-height: ${({ $modal }) => ($modal ? '20px' : '22px')};
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${flora.titleFg};
  text-align: center;
`;

function normalizeUrl(raw) {
  return String(raw)
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0];
}

/** Same title string morphs from hero → page title; words rise in on first paint. */
function WelcomeTitle({ firstName, lifted, id }) {
  const text = firstName
    ? `We're glad you're here, ${firstName}`
    : "We're glad you're here";
  const words = text.split(' ');

  return (
    <TeaserTitle id={id} $lifted={lifted}>
      {words.map((word, i) => (
        <TitleWord key={`${word}-${i}`} $delay={120 + i * 95}>
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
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
  onDescriptionChange,
  factsReady,
  showCrawl,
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
        <CrawlCaption>
          <Spark aria-hidden="true" />
          {crawlCaption}
        </CrawlCaption>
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
        <LightLabel htmlFor="v11-business-desc">Business description</LightLabel>
        <DescArea
          $modal={modal}
          id="v11-business-desc"
          value={description}
          onChange={(e) => onDescriptionChange?.(e.target.value)}
        />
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
  /** URL from signup / CRM. Empty/null → ask; set → “found this for you”. */
  suggestedWebsiteUrl,
}) {
  const isRetailFlow = flow === 'retail';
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
  const [step, setStep] = useState('welcome');
  // welcome | detecting | industry-confirm | generating | review
  const [teaserLifted, setTeaserLifted] = useState(false);
  const [showSubline, setShowSubline] = useState(false);
  const [showWebsite, setShowWebsite] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState(
    hasSuggestedUrl ? normalizeUrl(resolvedSuggestedUrl) : '',
  );
  const [retailAccepted, setRetailAccepted] = useState(null);
  const [skillRevealCount, setSkillRevealCount] = useState(0);
  const [laborIndex, setLaborIndex] = useState(-1);
  const [laborStatuses, setLaborStatuses] = useState(['hidden', 'hidden', 'hidden', 'hidden']);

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
  const beats = useMemo(
    () => (retailAccepted ? RETAIL_SETUP_PHASES : profile.setupBeats),
    [retailAccepted, profile.setupBeats],
  );
  const setupKey = beats.map((b) => b.short).join('|');
  const laborComplete = laborStatuses.length > 0 && laborStatuses.every((s) => s === 'done');
  const factsReady = step === 'review' || laborComplete;
  const activePhase = laborIndex >= 0 ? beats[laborIndex]?.phase : 'crawl';
  const showCrawl = step === 'generating' && (laborIndex < 0 || activePhase === 'crawl');
  const firstName = profile.userName === 'there' ? null : profile.userName;
  const brandTheme = profile.brandTheme;
  const crawlSrc = brandTheme?.useAssets ? brandTheme.cover : null;
  const logoSrc = brandTheme?.useAssets ? brandTheme.logo : null;

  // Story beats (paced for presentation):
  // 1) Title alone  2) Personalized tailor line  3) Hold  4) Lift  5) Website step
  useEffect(() => {
    if (step !== 'welcome') return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const sublineAt = prefersReduced ? 160 : 1600;
    const liftAt = prefersReduced ? 320 : 4200;
    const websiteAt = prefersReduced ? 360 : liftAt + 750;

    const timers = [
      window.setTimeout(() => setShowSubline(true), sublineAt),
      window.setTimeout(() => setTeaserLifted(true), liftAt),
      window.setTimeout(() => setShowWebsite(true), websiteAt),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [step]);

  useEffect(() => {
    if (step === 'review') {
      setDescription(profile.description);
    }
  }, [profile.description, step]);

  useEffect(() => {
    if (step !== 'generating') return undefined;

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
  }, [step, setupKey, beats]);

  const beginWorkspaceSetup = () => setStep('generating');

  const startGenerating = () => {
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
    });
  };

  const activeBeat =
    laborIndex >= 0
      ? beats[laborIndex]
      : { activity: 'Opening your website', detail: 'Web crawler is starting', done: 'Start' };
  const statusLabel =
    laborIndex < 0
      ? `Opening ${profile.host}`
      : laborStatuses[laborIndex] === 'loading'
        ? activeBeat.activity
        : activeBeat.done;

  const onWelcome = step === 'welcome';
  const onIndustryFork = step === 'detecting' || step === 'industry-confirm';
  const showRetailSkills =
    retailAccepted && (activeBeat?.nestSkills || skillRevealCount > 0);
  const siteInputId = isModal ? 'v11-1-site' : 'v11-site';
  const sitePrompt = hasSuggestedUrl
    ? 'Found this website for you. Is this correct?'
    : 'What is your website?';

  const flowUi = (
    <Page
      $modal={isModal}
      role={isModal ? 'dialog' : undefined}
      aria-modal={isModal ? true : undefined}
      aria-labelledby={isModal ? 'v11-onboarding-title' : undefined}
    >
      <BottomGlow $modal={isModal} aria-hidden="true">
        <img src={aiGlow} alt="" width={280} height={280} />
      </BottomGlow>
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
        key={step === 'generating' || step === 'review' ? 'build' : step}
      >
        {step === 'welcome' && (
          <WelcomeScene $modal={isModal} $lifted={teaserLifted}>
            <TeaserBlock $lifted={teaserLifted}>
              <BrandMark $modal={isModal} $hide={!teaserLifted}>
                <ZendeskIcon aria-hidden="true" />
                <BrandWord>Zendesk</BrandWord>
              </BrandMark>
              <TeaserMark $hide={teaserLifted} aria-hidden="true">
                <ZendeskIcon />
              </TeaserMark>
              <TitleCluster>
                <WelcomeTitle
                  id="v11-onboarding-title"
                  firstName={firstName}
                  lifted={teaserLifted}
                />
                <LeadLine $modal={isModal} $show={showWebsite}>
                  Just add your website and we&rsquo;ll customize your Trial with an
                  Agent,
                  <br />
                  knowledge, and tickets that are personal to your business.
                </LeadLine>
              </TitleCluster>
              {/* Unmount spinner on lift — collapsing ring left a dark sliver under the lead. */}
              {showSubline && !teaserLifted && (
                <>
                  <TeaserSub>
                    {hasSuggestedUrl && profile.brand
                      ? `Next: customize your Trial for ${profile.brand}.`
                      : 'Next: customize your Trial with an Agent and knowledge.'}
                  </TeaserSub>
                  <TeaserSpinnerSlot aria-hidden="true">
                    <TeaserSpinner />
                  </TeaserSpinnerSlot>
                </>
              )}

              <WebsiteEnter $modal={isModal} $show={showWebsite}>
                <SitePrompt $modal={isModal} id={`${siteInputId}-prompt`}>
                  {sitePrompt}
                </SitePrompt>
                <Field $modal={isModal} style={{ marginBottom: 0 }}>
                  <TextInput
                    $modal={isModal}
                    id={siteInputId}
                    aria-labelledby={`${siteInputId}-prompt`}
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
                </Field>

                <Actions $modal={isModal} style={{ marginTop: isModal ? 12 : 16 }}>
                  <PrimaryBtn
                    type="button"
                    $modal={isModal}
                    disabled={!normalizeUrl(websiteUrl)}
                    onClick={startGenerating}
                  >
                    Continue
                  </PrimaryBtn>
                </Actions>
                {onSkip ? (
                  <SkipBtn
                    type="button"
                    $modal={isModal}
                    onClick={onSkip}
                    style={{ alignSelf: 'center', marginTop: isModal ? 8 : 12 }}
                  >
                    Set up manually later
                  </SkipBtn>
                ) : null}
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
              <Spark aria-hidden="true" />
              Detecting industry
            </DetectPill>
          </StoryStack>
        )}

        {step === 'industry-confirm' && (
          <StoryStack $modal={isModal} style={{ maxWidth: isModal ? 440 : 560 }}>
            <StoryTitle
              id="v11-onboarding-title"
              $modal={isModal}
              style={{ whiteSpace: 'normal', textWrap: 'balance' }}
            >
              Based on your website, your business is in retail. Does this look
              right?
            </StoryTitle>
            <StoryBody $modal={isModal} style={{ maxWidth: '42ch' }}>
              We&rsquo;ll set you up with best-practice workflows for businesses in
              your industry.
            </StoryBody>
            <ActionFooter $modal={isModal}>
              <FooterLink type="button" $modal={isModal} onClick={skipRetailSetup}>
                No, skip retail setup
              </FooterLink>
              <FooterPrimary type="button" $modal={isModal} onClick={confirmRetail}>
                Yes, that&rsquo;s correct
              </FooterPrimary>
            </ActionFooter>
          </StoryStack>
        )}

        {(step === 'generating' || step === 'review') && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal}>
              {step === 'generating'
                ? 'Setting up Zendesk for you'
                : 'Here\u2019s what we know about you'}
            </StoryTitle>
            {step === 'generating' ? (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: isModal ? 12 : 20,
                }}
              >
                <StatusPill>
                  <Spark aria-hidden="true" />
                  {activeBeat.detail || statusLabel}
                </StatusPill>
              </div>
            ) : (
              <StoryBody $modal={isModal}>
                {retailAccepted
                  ? 'We\u2019ll use it next for retail skills, knowledge, and your AI agent.'
                  : 'We\u2019ll use it next for knowledge, tickets, and your AI agent.'}
              </StoryBody>
            )}

            <KnowledgeCard $modal={isModal}>
              <ProfilePreview
                profile={profile}
                description={description}
                onDescriptionChange={setDescription}
                factsReady={factsReady && !showCrawl}
                showCrawl={showCrawl}
                crawlSrc={crawlSrc}
                crawlCaption={
                  laborIndex < 0
                    ? `Opening ${profile.host}`
                    : activeBeat.activity
                }
                logoSrc={logoSrc}
                brandTheme={brandTheme}
                modal={isModal}
              />
            </KnowledgeCard>

            <StatusSlot $modal={isModal}>
              {step === 'generating' ? (
                showRetailSkills && skillRevealCount > 0 ? (
                  <RetailSkillList aria-label="Retail skills">
                    {RETAIL_SKILLS.slice(0, skillRevealCount).map((item) => (
                      <RetailSkillItem key={item}>{item}</RetailSkillItem>
                    ))}
                  </RetailSkillList>
                ) : null
              ) : retailAccepted ? (
                <RetailProgress aria-label="Retail setup complete">
                  <RetailProgressItem>
                    <CheckDoubleIcon aria-hidden="true" />
                    Setting up support channels for your customers
                  </RetailProgressItem>
                  <RetailProgressItem>
                    <CheckDoubleIcon aria-hidden="true" />
                    Creating views and ticket fields related to your business
                  </RetailProgressItem>
                  <RetailProgressItem>
                    <CheckDoubleIcon aria-hidden="true" />
                    <span>
                      Creating starter <strong>retail</strong> skills to automate 35%
                      of your contacts
                    </span>
                  </RetailProgressItem>
                </RetailProgress>
              ) : (
                <ReadyStrip aria-label="Setup complete">
                  <ReadyItem>
                    <CheckCircleIcon aria-hidden="true" />
                    Articles and knowledge base
                  </ReadyItem>
                  <ReadyItem>
                    <CheckCircleIcon aria-hidden="true" />
                    First ticket
                  </ReadyItem>
                  <ReadyItem>
                    <CheckCircleIcon aria-hidden="true" />
                    AI Agent
                  </ReadyItem>
                </ReadyStrip>
              )}
            </StatusSlot>

            {step === 'review' ? (
              <Actions $modal={isModal} style={{ marginTop: isModal ? 12 : 18 }}>
                <PrimaryBtn
                  type="button"
                  $modal={isModal}
                  onClick={finishOnboarding}
                >
                  Take me there
                </PrimaryBtn>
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
