import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import ZendeskIcon from '@zendeskgarden/svg-icons/src/16/zendesk-stroke.svg?react';
import CheckCircleIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import LinkIcon from '@zendeskgarden/svg-icons/src/16/link-stroke.svg?react';
import heroImage from '../assets/trial-welcome-hero.jpg';
import joesCover from '../assets/joes-coffee-cover.jpg';
import joesLogo from '../assets/joes-coffee-logo.png';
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
  justify-content: flex-start;
  padding: max(16px, env(safe-area-inset-top)) 16px 28px;
  padding-bottom: max(28px, env(safe-area-inset-bottom));
  background: ${flora.canvas};
  color: ${flora.titleFg};
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: ${({ theme }) => theme?.fonts?.system || 'system-ui, sans-serif'};

  ${({ $modal }) =>
    $modal &&
    css`
      /* Stretch to content; never scroll. */
      min-height: 0;
      height: auto;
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

const Glow = styled.div`
  position: absolute;
  width: min(680px, 130vw);
  height: min(420px, 70vh);
  left: 50%;
  top: 220px;
  transform: translate(-50%, -50%);
  background:
    radial-gradient(
      ellipse 55% 50% at 40% 42%,
      ${({ $brand }) => ($brand ? $brand.glow : flora.glow)} 0%,
      transparent 70%
    ),
    radial-gradient(
      ellipse 45% 40% at 65% 58%,
      ${({ $brand }) => ($brand ? $brand.glowAccent : flora.glowAccent)} 0%,
      transparent 68%
    );
  filter: blur(32px);
  pointer-events: none;
  animation: ${glowPulse} 7s ease-in-out infinite;
  transition: background 0.8s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const BrandMark = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${flora.logoFg};
  padding: ${({ $modal }) => ($modal ? '0 0 8px' : '4px 0 12px')};
  flex-shrink: 0;
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  transition: opacity 0.35s ease;

  svg {
    width: 20px;
    height: 20px;
  }
`;

const BrandWord = styled.span`
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${flora.bodyFg};
`;

const Stage = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ $modal }) => ($modal ? '12px' : '16px')};
  margin-top: ${({ $welcome, $modal }) =>
    $welcome || $modal ? '0' : 'clamp(8px, 4vh, 32px)'};
  flex: ${({ $welcome }) => ($welcome ? 1 : 'none')};
  min-height: ${({ $welcome, $modal }) => {
    if (!$welcome) return 'auto';
    return $modal ? '400px' : 'min(560px, calc(100dvh - 72px))';
  }};
  animation: ${fadeIn} 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const WelcomeScene = styled.div`
  position: relative;
  width: 100%;
  flex: 1;
  min-height: ${({ $modal }) => ($modal ? '400px' : 'inherit')};
`;

/** Absolute so lift is a continuous move+shrink, not a flex reflow jump. */
const TeaserBlock = styled.div`
  position: absolute;
  left: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: min(100%, ${({ $lifted }) => ($lifted ? '100%' : '28ch')});
  gap: ${({ $lifted }) => ($lifted ? '6px' : '12px')};
  padding: 0 8px;
  box-sizing: border-box;
  top: ${({ $lifted }) => ($lifted ? '0' : '46%')};
  transform: translate(-50%, ${({ $lifted }) => ($lifted ? '0' : '-50%')});
  transition:
    top 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    gap 0.7s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TeaserMark = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${flora.surface};
  border: 1px solid ${flora.border};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  color: ${flora.logoFg};
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  max-height: ${({ $hide }) => ($hide ? '0' : '56px')};
  margin-bottom: ${({ $hide }) => ($hide ? '0' : '8px')};
  transform: scale(${({ $hide }) => ($hide ? 0.7 : 1)});
  overflow: hidden;
  transition:
    opacity 0.45s ease,
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    max-height 0.55s ease,
    margin-bottom 0.55s ease;

  svg {
    width: 22px;
    height: 22px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TeaserTitle = styled.h1`
  margin: 0;
  font-size: ${({ $lifted }) => ($lifted ? '22px' : 'clamp(28px, 7.5vw, 36px)')};
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${flora.titleFg};
  transition: font-size 0.9s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TeaserSub = styled.p`
  margin: 0;
  font-size: ${({ $lifted }) => ($lifted ? '14px' : '16px')};
  line-height: 1.4;
  color: ${flora.bodyFg};
  max-height: ${({ $hide }) => ($hide ? '0' : '4.5em')};
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  overflow: hidden;
  transition:
    font-size 0.75s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.45s ease,
    max-height 0.55s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const TeaserSpinner = styled.span`
  width: 22px;
  height: 22px;
  margin-top: ${({ $hide }) => ($hide ? '0' : '18px')};
  border-radius: 50%;
  border: 2px solid ${flora.border};
  border-top-color: ${flora.logoFg};
  animation: ${ringSpin} 0.85s linear infinite;
  opacity: ${({ $hide }) => ($hide ? 0 : 1)};
  max-height: ${({ $hide }) => ($hide ? '0' : '22px')};
  overflow: hidden;
  transition: opacity 0.4s ease, margin-top 0.5s ease, max-height 0.5s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

const WebsiteEnter = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  padding-top: ${({ $modal }) => ($modal ? '72px' : '96px')};
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  transform: translateY(${({ $show }) => ($show ? '0' : '18px')});
  transition:
    opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.15s,
    transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
  pointer-events: ${({ $show }) => ($show ? 'auto' : 'none')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
    transform: none;
  }
`;

const StoryCard = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding: ${({ $modal }) => ($modal ? '18px 16px 16px' : '28px 22px 22px')};
  border-radius: ${({ $modal }) => ($modal ? '16px' : '20px')};
  background: ${flora.surface};
  border: 1px solid
    ${({ $brand }) => ($brand ? 'rgba(74, 47, 36, 0.16)' : flora.border)};
  box-shadow: ${({ $brand }) =>
    $brand
      ? '0 12px 40px rgba(74, 47, 36, 0.1)'
      : flora.cardShadow};
  text-align: center;
  transition: border-color 0.6s ease, box-shadow 0.6s ease;
`;

const StoryTitle = styled.h1`
  margin: ${({ $modal }) => ($modal ? '0 0 6px' : '0 0 10px')};
  font-size: ${({ $modal }) => ($modal ? '22px' : 'clamp(24px, 6vw, 30px)')};
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${flora.titleFg};
`;

const StoryBody = styled.p`
  margin: ${({ $modal }) => ($modal ? '0 auto 12px' : '0 auto 22px')};
  max-width: 34ch;
  font-size: ${({ $modal }) => ($modal ? '13px' : '14px')};
  line-height: ${({ $modal }) => ($modal ? '18px' : '20px')};
  color: ${flora.bodyFg};
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  margin-bottom: 16px;
`;

const FieldLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: ${flora.labelFg};
`;

const TextInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  height: 48px;
  padding: 0 14px;
  border-radius: 12px;
  border: 1px solid ${flora.border};
  background: ${flora.surface};
  color: ${flora.titleFg};
  font-family: inherit;
  font-size: 15px;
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
  gap: 10px;
  flex-wrap: wrap;
`;

const Btn = styled.button`
  flex: 1;
  min-width: 120px;
  min-height: ${({ $modal }) => ($modal ? '40px' : '44px')};
  padding: 0 16px;
  border-radius: 99px;
  border: none;
  font-family: inherit;
  font-size: 14px;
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
    ${({ $brand }) => ($brand?.chromeBorder ? $brand.chromeBorder : flora.border)};
  background: ${({ $brand }) => ($brand?.chrome ? $brand.chrome : '#eef0f0')};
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
  padding: ${({ $modal }) => ($modal ? '10px' : '12px')};
  display: flex;
  flex-direction: column;
  gap: ${({ $modal }) => ($modal ? '8px' : '10px')};
  background: ${flora.surface};
  color: ${flora.titleFg};
`;

const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const LogoPair = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

const CustomerMark = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${flora.emphasis};
  color: ${palette.white};
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(47, 57, 65, 0.08);

  img {
    width: 118%;
    height: 118%;
    object-fit: cover;
    object-position: center;
    display: block;
  }
`;

const PairX = styled.span`
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  color: ${flora.labelFg};
  opacity: 0.7;
`;

const ZendeskMark = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: ${flora.logoFg};
  color: ${palette.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 1px rgba(3, 54, 61, 0.12);

  svg {
    width: 16px;
    height: 16px;
  }
`;

const BrandName = styled.span`
  font-size: 15px;
  font-weight: 600;
  color: ${flora.titleFg};
`;

const DomainText = styled.span`
  font-size: 12px;
  color: ${flora.link};
`;

const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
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
  padding: ${({ $modal }) => ($modal ? '8px 12px' : '10px 14px')};
  border-radius: 99px;
  background: ${({ $brand }) => ($brand?.latte ? $brand.latte : flora.canvas)};
  border: 1px solid
    ${({ $brand }) => ($brand?.chromeBorder ? $brand.chromeBorder : flora.border)};
  color: ${flora.titleFg};
  font-size: 13px;
  font-weight: 600;
  text-align: left;

  svg {
    width: 14px;
    height: 14px;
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

const IdentityText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  text-align: left;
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
  height: ${({ $modal }) => ($modal ? '88px' : '112px')};
  border-radius: 10px;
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

const SiteCardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
`;

function normalizeUrl(raw) {
  return String(raw)
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0];
}

function BrandAvatar({ profile, logoSrc }) {
  return (
    <LogoPair aria-hidden="true">
      <CustomerMark>
        {logoSrc ? <img src={logoSrc} alt="" /> : profile.logoInitial}
      </CustomerMark>
      <PairX>×</PairX>
      <ZendeskMark>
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
        <CoverWrap $modal={modal} $zoom={coverSrc ? '12% 42%' : undefined}>
          <img src={image} alt="" />
          <CoverBadge>{profile.coverHint}</CoverBadge>
        </CoverWrap>
      ) : (
        <Bone
          style={{ height: modal ? 88 : 112, borderRadius: 10 }}
          aria-hidden="true"
        />
      )}

      <CardTop>
        <Identity>
          <BrandAvatar profile={profile} logoSrc={logoSrc} />
          <IdentityText>
            <BrandName>{profile.brand}</BrandName>
          </IdentityText>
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

  // Trailer: hold center → smoothly lift+shrink → fade website in under it.
  useEffect(() => {
    if (step !== 'welcome') return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hold = prefersReduced ? 300 : 1700;
    // Start website fade mid-lift so it feels continuous, not a hard cut.
    const reveal = prefersReduced ? 60 : 420;

    const t1 = window.setTimeout(() => setTeaserLifted(true), hold);
    const t2 = window.setTimeout(() => setShowWebsite(true), hold + reveal);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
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
      <Glow $brand={branded ? brandTheme : null} aria-hidden="true" />
      <BrandMark $modal={isModal} $hide={onWelcome && !teaserLifted}>
        <ZendeskIcon aria-hidden="true" />
        <BrandWord>Zendesk</BrandWord>
      </BrandMark>

      <Stage
        $welcome={onWelcome}
        $modal={isModal}
        key={step === 'generating' || step === 'review' ? 'build' : step}
      >
        {step === 'welcome' && (
          <WelcomeScene $modal={isModal}>
            <TeaserBlock $lifted={teaserLifted}>
              <TeaserMark $hide={teaserLifted} aria-hidden="true">
                <ZendeskIcon />
              </TeaserMark>
              <TeaserTitle id="v11-onboarding-title" $lifted={teaserLifted}>
                {firstName
                  ? `We're glad you're here, ${firstName}`
                  : "We're glad you're here"}
              </TeaserTitle>
              <TeaserSub $lifted={teaserLifted} $hide={teaserLifted}>
                Next, let&rsquo;s tailor your Zendesk workspace and AI agent.
              </TeaserSub>
              <TeaserSpinner $hide={teaserLifted} aria-hidden="true" />
            </TeaserBlock>

            <WebsiteEnter $modal={isModal} $show={showWebsite}>
              <StoryCard $modal={isModal} style={{ textAlign: 'left', paddingTop: 20 }}>
                <SiteCardTop>
                  <IdentityText>
                    <BrandName>{profile.brand}</BrandName>
                    <DomainText>We found this site for you</DomainText>
                  </IdentityText>
                </SiteCardTop>
                <Field style={{ marginBottom: 0, marginTop: 14 }}>
                  <FieldLabel htmlFor={siteInputId}>Website URL</FieldLabel>
                  <TextInput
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
                </Field>
              </StoryCard>

              <StoryBody
                $modal={isModal}
                style={{
                  margin: isModal ? '10px auto 12px' : '14px auto 16px',
                  textAlign: 'center',
                }}
              >
                Looks right? Continue and we&rsquo;ll set up your Zendesk workspace
                and an AI agent that knows {profile.brand}.
              </StoryBody>
              <Actions>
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
          </WelcomeScene>
        )}

        {(step === 'generating' || step === 'review') && (
          <>
            <StoryCard $modal={isModal} $brand={branded ? brandTheme : null}>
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
                      Articles
                    </ReadyItem>
                    <ReadyItem $brand={branded ? brandTheme : null}>
                      <CheckCircleIcon aria-hidden="true" />
                      Knowledge base
                    </ReadyItem>
                    <ReadyItem $brand={branded ? brandTheme : null}>
                      <CheckCircleIcon aria-hidden="true" />
                      AI Agent is now ready
                    </ReadyItem>
                  </ReadyStrip>
                )}
              </StatusSlot>

              {step === 'review' ? (
                <Actions style={{ marginTop: isModal ? 12 : 16 }}>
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
            </StoryCard>
          </>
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
