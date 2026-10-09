import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import ZendeskIcon from '@zendeskgarden/svg-icons/src/16/zendesk-stroke.svg?react';
import CheckCircleIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import LinkIcon from '@zendeskgarden/svg-icons/src/16/link-stroke.svg?react';
import heroImage from '../assets/trial-welcome-hero.jpg';
import joesCover from '../assets/joes-coffee-cover.png';
import joesLogo from '../assets/joes-coffee-logo.png';
import aiGlow from '../assets/v11-ai-glow.svg';
import { buildDomainProfile } from './domainProfile';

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

const BEAT_MS = 1700;
const BEAT_GAP = 380;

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
  max-width: ${({ $modal }) => ($modal ? '34ch' : '40ch')};
  font-size: ${({ $modal }) => ($modal ? '13px' : '15px')};
  line-height: ${({ $modal }) => ($modal ? '18px' : '22px')};
  color: ${flora.bodyFg};
  text-align: center;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  max-height: ${({ $show }) => ($show ? '5em' : '0')};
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
    max-height: ${({ $show }) => ($show ? '5em' : '0')};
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
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${flora.titleFg};
  white-space: nowrap;

  @media (max-width: 420px) {
    white-space: normal;
    text-wrap: balance;
  }
`;

const StoryBody = styled.p`
  margin: ${({ $modal }) => ($modal ? '0 auto 12px' : '0 auto 24px')};
  max-width: ${({ $modal }) => ($modal ? '34ch' : '40ch')};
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
  background: ${({ $brand }) => ($brand ? $brand.accent : flora.emphasis)};
  color: ${palette.white};

  &:hover:not(:disabled) {
    background: ${({ $brand }) => ($brand ? '#3a241c' : '#1f2120')};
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

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: ${({ $withLogo }) => ($withLogo ? '6px 14px 6px 6px' : '8px 14px')};
  border-radius: 99px;
  background: ${({ $brand }) => ($brand ? $brand.accentSoft : flora.successSoft)};
  border: 1px solid
    ${({ $brand }) => ($brand ? 'rgba(74, 47, 36, 0.18)' : flora.successBorder)};
  color: ${({ $brand }) => ($brand ? $brand.accent : flora.success)};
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

const PreviewFrame = styled.div`
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid
    ${({ $brand }) => ($brand?.chromeBorder ? $brand.chromeBorder : flora.border)};
  background: ${flora.canvas};
  margin-bottom: ${({ $modal }) => ($modal ? '10px' : '14px')};
  text-align: left;
`;

const PreviewChrome = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border-bottom: 1px solid
    ${({ $brand }) =>
      $brand?.accent ? 'rgba(74, 47, 36, 0.35)' : flora.border};
  background: ${({ $brand }) => ($brand?.accent ? $brand.accent : '#eef0f0')};
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ $c }) => $c};
  opacity: 0.75;
`;

const PreviewBody = styled.div`
  position: relative;
  background: ${flora.surface};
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
  padding: ${({ $modal }) => ($modal ? '12px' : '16px')};
  display: flex;
  flex-direction: column;
  gap: ${({ $modal }) => ($modal ? '12px' : '16px')};
  background: ${flora.surface};
  color: ${flora.titleFg};
  text-align: left;
`;

const Identity = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ $modal }) => ($modal ? '8px' : '10px')};
  margin-bottom: ${({ $modal }) => ($modal ? '4px' : '6px')};
`;

const LogoPair = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ $modal }) => ($modal ? '8px' : '10px')};
  flex-shrink: 0;
`;

const CustomerMark = styled.span`
  width: ${({ $modal }) => ($modal ? '40px' : '48px')};
  height: ${({ $modal }) => ($modal ? '40px' : '48px')};
  border-radius: 50%;
  background: ${flora.emphasis};
  color: ${palette.white};
  font-size: ${({ $modal }) => ($modal ? '14px' : '16px')};
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(47, 57, 65, 0.08);

  /* Asset has white padding around the circular mark — scale past it. */
  img {
    width: 158%;
    height: 158%;
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }
`;

const PairX = styled.span`
  font-size: ${({ $modal }) => ($modal ? '12px' : '14px')};
  font-weight: 600;
  line-height: 1;
  color: ${flora.labelFg};
  opacity: 0.7;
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
  box-shadow: 0 0 0 1px rgba(3, 54, 61, 0.12);

  svg {
    width: ${({ $modal }) => ($modal ? '18px' : '22px')};
    height: ${({ $modal }) => ($modal ? '18px' : '22px')};
  }
`;

const BrandName = styled.span`
  font-size: ${({ $modal }) => ($modal ? '15px' : '17px')};
  font-weight: 600;
  color: ${flora.titleFg};
`;

const DomainText = styled.span`
  font-size: ${({ $modal }) => ($modal ? '12px' : '13px')};
  color: ${flora.link};
`;

const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const LightLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${flora.labelFg};
`;

const FieldValue = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${flora.titleFg};
`;

const UrlChip = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  margin: ${({ $modal }) => ($modal ? '0 0 10px' : '0 0 16px')};
  padding: ${({ $modal }) => ($modal ? '8px 12px' : '12px 16px')};
  border-radius: 99px;
  background: ${({ $brand }) => ($brand?.latte ? $brand.latte : flora.canvas)};
  border: 1px solid
    ${({ $brand }) => ($brand?.chromeBorder ? $brand.chromeBorder : flora.border)};
  color: ${flora.titleFg};
  font-size: ${({ $modal }) => ($modal ? '13px' : '14px')};
  font-weight: 600;
  text-align: left;

  svg {
    width: ${({ $modal }) => ($modal ? '14px' : '16px')};
    height: ${({ $modal }) => ($modal ? '14px' : '16px')};
    flex-shrink: 0;
    color: ${({ $brand }) => ($brand?.caramel ? $brand.caramel : flora.bodyFg)};
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: ${({ $brand }) => ($brand?.caramel ? $brand.caramel : flora.link)};
  }
`;

/** Compact completion checklist inside the review card. */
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
  color: ${({ $brand }) => ($brand ? $brand.accent : flora.success)};
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

const CoverBadge = styled.span`
  position: absolute;
  left: 8px;
  bottom: 8px;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(23, 26, 28, 0.72);
  color: ${palette.white};
  font-size: 10px;
  font-weight: 600;
`;

const CoverWrap = styled.div`
  position: relative;
  height: ${({ $modal }) => ($modal ? '88px' : '140px')};
  border-radius: ${({ $modal }) => ($modal ? '10px' : '12px')};
  overflow: hidden;
  background: #eef2f4;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${({ $zoom }) => $zoom || 'center'};
    transform: ${({ $zoom }) => ($zoom ? 'scale(1.08)' : 'none')};
    transform-origin: left center;
    display: block;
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

function BrandAvatar({ profile, logoSrc, modal = false }) {
  return (
    <LogoPair $modal={modal} aria-hidden="true">
      <CustomerMark $modal={modal}>
        {logoSrc ? <img src={logoSrc} alt="" /> : profile.logoInitial}
      </CustomerMark>
      <PairX $modal={modal}>×</PairX>
      <ZendeskMark $modal={modal}>
        <ZendeskIcon />
      </ZendeskMark>
    </LogoPair>
  );
}

function ProfilePreview({
  profile,
  description,
  audience,
  statuses,
  ready,
  coverSrc,
  logoSrc,
  brandTheme,
  modal = false,
}) {
  const coverReady = ready || statuses[0] === 'done';
  const descReady = ready || statuses[1] === 'done';
  const audienceReady = ready || statuses[2] === 'done' || statuses[3] === 'done';
  const image = coverSrc || heroImage;

  return (
    <ProfileShell $modal={modal}>
      {coverReady ? (
        <CoverWrap $modal={modal} $zoom={coverSrc ? '50% 18%' : undefined}>
          <img src={image} alt="" />
          <CoverBadge>{profile.coverHint}</CoverBadge>
        </CoverWrap>
      ) : (
        <Bone
          style={{ height: modal ? 88 : 140, borderRadius: modal ? 10 : 12 }}
          aria-hidden="true"
        />
      )}

      <CardTop>
        <Identity $modal={modal}>
          <BrandAvatar profile={profile} logoSrc={logoSrc} modal={modal} />
          <BrandName $modal={modal}>{profile.brand}</BrandName>
        </Identity>
      </CardTop>

      <FieldBlock>
        <LightLabel>Business description</LightLabel>
        {descReady ? (
          <FieldValue>{description}</FieldValue>
        ) : (
          <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Bone style={{ height: 10, width: '100%' }} />
            <Bone style={{ height: 10, width: '90%' }} />
            <Bone style={{ height: 10, width: '72%' }} />
          </div>
        )}
      </FieldBlock>

      <FieldBlock>
        <LightLabel>Target audience</LightLabel>
        {audienceReady ? (
          <FieldValue>{audience}</FieldValue>
        ) : (
          <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Bone style={{ height: 10, width: '86%' }} />
            <Bone style={{ height: 10, width: '60%' }} />
          </div>
        )}
      </FieldBlock>
    </ProfileShell>
  );
}

/**
 * Centered story onboarding in light Flora colors.
 * Pattern from reference screenshots; palette from prior v11.
 * @param {'fullscreen' | 'modal'} presentation — modal sits over blurred Launchpad (v11.1).
 */
export function OnboardingFlow({ onComplete, onSkip, presentation = 'fullscreen' }) {
  const isModal = presentation === 'modal';
  const [step, setStep] = useState('welcome'); // welcome | generating | review
  const [teaserLifted, setTeaserLifted] = useState(false);
  const [showSubline, setShowSubline] = useState(false);
  const [showWebsite, setShowWebsite] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('joescoffee.com');
  const [laborIndex, setLaborIndex] = useState(-1);
  const [laborStatuses, setLaborStatuses] = useState(['hidden', 'hidden', 'hidden', 'hidden']);

  const profile = useMemo(() => buildDomainProfile(websiteUrl), [websiteUrl]);
  const [description, setDescription] = useState(profile.description);
  const [audience, setAudience] = useState(profile.audience);
  const beats = profile.setupBeats;
  const setupKey = beats.map((b) => b.short).join('|');
  const laborComplete = laborStatuses.every((s) => s === 'done');
  const displayUrl = `https://${profile.host}`;
  const firstName = profile.userName === 'there' ? null : profile.userName;
  const brandTheme = profile.brandTheme;
  // Subtle brand tint after site confirm — logo/cover show we pulled real assets.
  const branded = step !== 'welcome' && Boolean(brandTheme);
  const coverSrc = brandTheme?.useAssets ? joesCover : null;
  const logoSrc = brandTheme?.useAssets ? joesLogo : null;

  // Story beats (paced for presentation):
  // 1) Title alone  2) Personalized tailor line  3) Hold  4) Lift  5) Website step
  useEffect(() => {
    if (step !== 'welcome') return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Word rise finishes ~0.7–0.9s; let Joe's greeting breathe first.
    const sublineAt = prefersReduced ? 160 : 1600;
    // Full hero (title + tailor line) holds before the morph.
    const liftAt = prefersReduced ? 320 : 4200;
    // Website cascade starts once the title is mid-flight.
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
      setAudience(profile.audience);
    }
  }, [profile.description, profile.audience, step]);

  useEffect(() => {
    if (step !== 'generating') return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const beatMs = prefersReduced ? 700 : BEAT_MS;
    const gap = prefersReduced ? 180 : BEAT_GAP;
    const delay = prefersReduced ? 220 : 400;

    setLaborStatuses(['hidden', 'hidden', 'hidden', 'hidden']);
    setLaborIndex(-1);

    const timers = [];
    beats.forEach((_, i) => {
      const at = delay + i * (beatMs + gap);
      timers.push(
        window.setTimeout(() => {
          setLaborIndex(i);
          setLaborStatuses((prev) => {
            const next = [...prev];
            next[i] = 'loading';
            return next;
          });
        }, at),
      );
      timers.push(
        window.setTimeout(() => {
          setLaborStatuses((prev) => {
            const next = [...prev];
            next[i] = 'done';
            return next;
          });
        }, at + beatMs),
      );
    });

    const doneAt = delay + beats.length * (beatMs + gap) + (prefersReduced ? 250 : 500);
    timers.push(window.setTimeout(() => setStep('review'), doneAt));

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [step, setupKey, beats]);

  const startGenerating = () => {
    const host = normalizeUrl(websiteUrl);
    if (!host) return;
    setWebsiteUrl(host);
    setStep('generating');
  };

  const finishOnboarding = () => {
    onComplete?.({
      ...profile,
      description,
      audience,
    });
  };

  const activeBeat =
    laborIndex >= 0 ? beats[laborIndex] : { activity: 'Opening your site', short: 'Start' };
  const statusLabel =
    laborIndex < 0
      ? `Reading ${profile.host}`
      : laborStatuses[laborIndex] === 'loading'
        ? activeBeat.activity
        : activeBeat.done;

  const onWelcome = step === 'welcome';
  const siteInputId = isModal ? 'v11-1-site' : 'v11-site';

  const flow = (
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
        $welcome={onWelcome}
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
                  Just add your website and we&rsquo;ll customize your trial with
                  tickets and info that match what you do.
                </LeadLine>
              </TitleCluster>
              {/* Unmount spinner on lift — collapsing ring left a dark sliver under the lead. */}
              {showSubline && !teaserLifted && (
                <>
                  <TeaserSub>
                    {profile.brand
                      ? `Next, let\u2019s tailor your Zendesk workspace for ${profile.brand}.`
                      : 'Next, let\u2019s tailor your Zendesk workspace and AI agent.'}
                  </TeaserSub>
                  <TeaserSpinnerSlot aria-hidden="true">
                    <TeaserSpinner />
                  </TeaserSpinnerSlot>
                </>
              )}

              <WebsiteEnter $modal={isModal} $show={showWebsite}>
                <SitePrompt $modal={isModal} id={`${siteInputId}-prompt`}>
                  We found this website for you. Is this correct?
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

        {(step === 'generating' || step === 'review') && (
          <StoryStack $modal={isModal}>
            <StoryTitle id="v11-onboarding-title" $modal={isModal}>
              {step === 'generating'
                ? `Setting up ${profile.brand} in Zendesk`
                : `We're getting things ready for ${profile.brand}`}
            </StoryTitle>
            <StoryBody $modal={isModal}>
              {step === 'generating'
                ? `We're shaping your workspace and AI agent from ${profile.host} — knowledge, profile, and answers that fit ${profile.brand}.`
                : `Articles, knowledge base, your first ticket, and your personal AI agent.`}
            </StoryBody>

            <UrlChip $modal={isModal} $brand={branded ? brandTheme : null}>
              <LinkIcon aria-hidden="true" />
              <span>{displayUrl}</span>
            </UrlChip>

            <PreviewFrame $modal={isModal} $brand={branded ? brandTheme : null}>
              <PreviewChrome $brand={branded ? brandTheme : null} aria-hidden="true">
                <Dot $c="#ff5f57" />
                <Dot $c="#febc2e" />
                <Dot $c="#28c840" />
              </PreviewChrome>
              <PreviewBody>
                <ProfilePreview
                  profile={profile}
                  description={description}
                  audience={audience}
                  statuses={laborStatuses}
                  ready={step === 'review' || laborComplete}
                  coverSrc={coverSrc}
                  logoSrc={logoSrc}
                  brandTheme={branded ? brandTheme : null}
                  modal={isModal}
                />
              </PreviewBody>
            </PreviewFrame>

            <StatusSlot $modal={isModal}>
              {step === 'generating' ? (
                <StatusPill $brand={branded ? brandTheme : null}>
                  <Spark aria-hidden="true" />
                  {statusLabel}
                </StatusPill>
              ) : (
                <ReadyStrip aria-label="Setup complete">
                  <ReadyItem $brand={branded ? brandTheme : null}>
                    <CheckCircleIcon aria-hidden="true" />
                    Articles and knowledge base
                  </ReadyItem>
                  <ReadyItem $brand={branded ? brandTheme : null}>
                    <CheckCircleIcon aria-hidden="true" />
                    Ticket view
                  </ReadyItem>
                  <ReadyItem $brand={branded ? brandTheme : null}>
                    <CheckCircleIcon aria-hidden="true" />
                    AI Agent is now ready
                  </ReadyItem>
                </ReadyStrip>
              )}
            </StatusSlot>

            {step === 'review' ? (
              <Actions $modal={isModal} style={{ marginTop: isModal ? 12 : 18 }}>
                <PrimaryBtn
                  type="button"
                  $modal={isModal}
                  $brand={branded ? brandTheme : null}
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
    return createPortal(<ModalScrim>{flow}</ModalScrim>, document.body);
  }

  return flow;
}

export default OnboardingFlow;
