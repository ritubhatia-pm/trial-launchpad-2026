import { useState, useRef, useLayoutEffect, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes, css, createGlobalStyle } from 'styled-components';
import { Anchor } from '@zendeskgarden/react-buttons';
import { Tag } from '@zendeskgarden/react-tags';
import { LG, MD, SM, XL } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import ChevronUpIcon from '@zendeskgarden/svg-icons/src/16/chevron-up-stroke.svg?react';
import GlobeIcon from '@zendeskgarden/svg-icons/src/16/globe-stroke.svg?react';
import FileDocumentIcon from '@zendeskgarden/svg-icons/src/16/file-document-stroke.svg?react';
import SparkleFillIcon from '@zendeskgarden/svg-icons/src/16/sparkle-fill.svg?react';
import HeadsetSparkleFillIcon from '@zendeskgarden/svg-icons/src/16/headset-sparkle-fill.svg?react';
import ZendeskIcon from '@zendeskgarden/svg-icons/src/16/zendesk-fill.svg?react';
import EmailIcon from '@zendeskgarden/svg-icons/src/16/email-stroke.svg?react';
import UserSoloIcon from '@zendeskgarden/svg-icons/src/16/user-solo-stroke.svg?react';
import NewWindowIcon from '@zendeskgarden/svg-icons/src/16/new-window-stroke.svg?react';
import {
  ReviewCrawlersModal,
  ReviewArticlesModal,
  AskAgentModal,
  AddKnowledgeModal,
  CompletionModal,
  RecommendationModal,
} from './ReviewModals';
/* The three overlapping "AI agents" avatars for the first section's Not started
   state (Figma 766:18295) — exported as a single flattened PNG since each is a
   product-tray robot glyph on a distinct token background. */
import noAiAgentsAvatars from '../assets/no-ai-agents-avatars.png';

const palette = PALETTE;

// Flora design tokens (from Figma)
const flora = {
  titleFg: '#646864', // fg/🌸 subtle
  descFg: '#68737d', // fg/subtle
  subtleFg: '#646864', // fg/🟢 subtle (source subtitles)
  cardBorder: '#eae9e8', // border/🌸 subtle
  panelBorder: '#dcdcda', // border/🟢 default
  iconBg: '#f7f7f7', // bg/🌸 subtle
  linkFg: '#406cc4', // fg/🌸 primary
  royalBg: '#f4f5fc', // royal/100 (right panel)
  rightBorder: '#e9ebed', // border/subtle
  lemonBg: '#ffea97', // tag/bg lemon
  lemonFg: '#3f2e00', // tag/fg lemon
  emphasis: '#2f3130', // button emphasis
  defaultFg: '#2f3941', // fg/default (active card title)
  previewFill: 'rgba(76, 103, 211, 0.5)',
};

// "Open but done" gradient — a single continuous green tint across the whole card.
const doneGradient =
  'linear-gradient(-33.23deg, rgba(255, 255, 255, 0.2) 45.474%, rgba(230, 250, 171, 0.2) 69.96%), #fff';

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

const PageHeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;

  @media (min-width: 769px) {
    min-width: 360px;
  }
`;

const ProgressSection = styled.div`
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
  border-radius: 8px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  width: 0;
  background: #4b7d04;
  border-radius: 8px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const CardsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

/* ------------------------------ Skeleton loader ----------------------------- */
/* Shown after the user dismisses the plan comparison ("Not now"): the launchpad
   page shells out into shimmering placeholders while it "reloads". */

const shimmer = keyframes`
  from {
    background-position: -200% 0;
  }
  to {
    background-position: 200% 0;
  }
`;

const SkeletonBlock = styled.div`
  width: ${({ $w }) => $w || '100%'};
  height: ${({ $h }) => $h || 16}px;
  border-radius: ${({ $r }) => ($r != null ? $r : 6)}px;
  background: linear-gradient(
    90deg,
    rgba(100, 104, 100, 0.08) 25%,
    rgba(100, 104, 100, 0.16) 37%,
    rgba(100, 104, 100, 0.08) 63%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SkeletonHeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const SkeletonHeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-width: 0;
`;

const SkeletonProgress = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`;

const SkeletonCard = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  background: ${palette.white};
`;

const SkeletonCardText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  min-width: 0;
`;

function LaunchpadSkeleton() {
  return (
    <ContentArea aria-busy="true" aria-label="Loading launchpad">
      <SkeletonHeaderRow>
        <SkeletonHeaderLeft>
          <SkeletonBlock $w="80px" $h={14} />
          <SkeletonBlock $w="340px" $h={26} $r={8} />
          <SkeletonBlock $w="220px" $h={16} />
        </SkeletonHeaderLeft>
        <SkeletonProgress>
          <SkeletonBlock $w="120px" $h={16} />
          <SkeletonBlock $w="300px" $h={12} $r={8} />
        </SkeletonProgress>
      </SkeletonHeaderRow>

      <CardsStack>
        {[0, 1, 2, 3, 4].map((i) => (
          <SkeletonCard key={i}>
            <SkeletonBlock $w="40px" $h={40} $r={8} style={{ flexShrink: 0 }} />
            <SkeletonCardText>
              <SkeletonBlock $w={`${60 - i * 6}%`} $h={16} />
              <SkeletonBlock $w={`${85 - i * 4}%`} $h={14} />
            </SkeletonCardText>
            <SkeletonBlock $w="88px" $h={20} $r={99} style={{ flexShrink: 0 }} />
          </SkeletonCard>
        ))}
      </CardsStack>
    </ContentArea>
  );
}

const cardExpandIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const cardSettleIn = keyframes`
  from {
    opacity: 0.35;
    transform: scale(0.97);
  }
  60% {
    transform: scale(1.01);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

// FLIP shared-element flight: after the welcome modal morphs into the "Done"
// card, the SAME card visually travels + resizes from its centered overlay rect
// into its final in-page first-slot rect, while the scrim fades — so it reads as
// the overlay "becoming part of the page". See DropInFlight below.
const FLIGHT_MS = 620;
const FLIGHT_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

const flightScrimFade = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;

// Full-viewport layer that hosts the traveling card + fading scrim during the
// flight. Pointer-events are off so the transient layer never eats clicks.
const FlightRoot = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
`;

const FlightScrim = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: ${flightScrimFade} ${FLIGHT_MS}ms ${FLIGHT_EASING} both;
`;

// The traveling card is positioned (fixed) at the TARGET rect; DropInFlight
// applies an inverse transform to start it at the SOURCE rect, then transitions
// transform → identity so it glides + resizes into the slot.
const FlightCard = styled.div`
  position: fixed;
  will-change: transform;
  transform-origin: top left;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 12px rgba(10, 13, 14, 0.16);
`;

// DropInFlight — the moving clone. Mounts when App has measured both rects. It
// renders its own TrialTopSection (visually identical to the modal's morphed
// card and to the in-flow section it lands on), so the source/target handoffs
// are seamless. Cleans up its listener/timer on unmount.
export function DropInFlight({ source, target, onDone }) {
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return undefined;

    const dx = source.left - target.left;
    const dy = source.top - target.top;
    const sx = source.width / target.width;
    const sy = source.height / target.height;

    // Invert: place the card at the source rect (over the just-removed modal).
    card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    void card.offsetWidth; // commit the inverted start before transitioning
    // Play: glide + resize into the target slot.
    card.style.transition = `transform ${FLIGHT_MS}ms ${FLIGHT_EASING}`;
    card.style.transform = 'translate(0px, 0px) scale(1, 1)';

    let finished = false;
    let fallbackId = 0;
    const finish = () => {
      if (finished) return;
      finished = true;
      card.removeEventListener('transitionend', onEnd);
      window.clearTimeout(fallbackId);
      onDone();
    };
    const onEnd = (event) => {
      if (event.target === card && event.propertyName === 'transform') finish();
    };
    card.addEventListener('transitionend', onEnd);
    fallbackId = window.setTimeout(finish, FLIGHT_MS + 150);

    return () => {
      card.removeEventListener('transitionend', onEnd);
      window.clearTimeout(fallbackId);
    };
  }, [source, target, onDone]);

  return createPortal(
    <FlightRoot aria-hidden="true">
      <FlightScrim />
      <FlightCard
        ref={cardRef}
        style={{
          top: `${target.top}px`,
          left: `${target.left}px`,
          width: `${target.width}px`,
          height: `${target.height}px`,
        }}
      >
        <TrialTopSection />
      </FlightCard>
    </FlightRoot>,
    document.body,
  );
}

const CardShell = styled.div`
  position: relative;
  isolation: isolate;
  border: 1px solid ${({ $borderColor }) => $borderColor || flora.cardBorder};
  border-radius: 16px;
  background: ${({ $background }) => $background};
  overflow: hidden;
  box-shadow: ${({ $elevated }) =>
    $elevated ? '0 16px 12px rgba(10, 13, 14, 0.16)' : '0 1px 3px rgba(10, 13, 14, 0.08)'};
  transition: box-shadow 0.25s ease, border-color 0.25s ease;

  ${({ $elevated, $noEntrance }) =>
    $elevated &&
    !$noEntrance &&
    css`
      animation: ${cardExpandIn} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
    `}

  ${({ $enter, $noEntrance }) =>
    $enter &&
    !$noEntrance &&
    css`
      animation: ${cardSettleIn} 0.32s cubic-bezier(0.34, 1.4, 0.64, 1) both;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const CardHeader = styled.button`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  padding: 20px 28px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;

  @media (max-width: 480px) {
    padding: 16px 20px;
  }
`;

const CardHeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const CardTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ChevronWrap = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${palette.grey[600]};
  flex-shrink: 0;
  margin-top: 2px;
`;

const DoneTag = styled(Tag)`
  && {
    background-color: #2f3130;
    color: ${palette.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;

const NextTag = styled(Tag)`
  && {
    background-color: #8d59b1;
    color: ${palette.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;

const NotStartedTag = styled(Tag)`
  && {
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;

const NeedsReviewTag = styled(Tag)`
  && {
    background-color: ${flora.lemonBg};
    color: ${flora.lemonFg};
    border: none;
    align-self: center;
    width: fit-content;
    border-radius: 99px;
    font-size: 10px;
    min-height: 16px;
    padding: 0 6px;
  }
`;

const SourceLink = styled(Anchor)`
  && {
    color: ${flora.linkFg};
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    text-decoration: none;
    flex-shrink: 0;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`;

const SectionHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  width: 100%;
  gap: 8px 12px;
`;

const ManageLink = styled(Anchor)`
  && {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${flora.linkFg};
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    text-decoration: none;
    flex-shrink: 0;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`;

const PillButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;
`;

const PrimaryButton = styled(PillButton)`
  background-color: ${flora.emphasis};
  color: ${palette.white};

  &:hover {
    background-color: #1f2120;
  }
`;

const BasicButton = styled(PillButton)`
  background-color: transparent;
  color: ${flora.emphasis};

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`;

const OutlineButton = styled(PillButton)`
  background-color: transparent;
  color: ${flora.emphasis};
  border: 1px solid #999b97;

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`;

const ExpandedCardBody = styled.div`
  display: flex;
  align-items: stretch;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const ExpandedHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding-right: 40px;
`;

const KnowledgeSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  padding-bottom: 32px;
`;

const CollapseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${palette.grey[700]};
  cursor: pointer;
  z-index: 1;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`;

const ExpandedLeft = styled.div`
  flex: 1;
  min-width: 0;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: ${({ $background }) => $background || 'transparent'};

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const ExpandedRight = styled.div`
  flex: 0 0 42%;
  min-width: 0;
  align-self: stretch;
  background: ${({ $background }) => $background || flora.royalBg};
  border-left: ${({ $plain }) => ($plain ? 'none' : `1px solid ${flora.rightBorder}`)};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 39px 74px;

  @media (max-width: 1024px) {
    flex: 1 1 auto;
    width: 100%;
    border-left: none;
    border-top: ${({ $plain }) => ($plain ? 'none' : `1px solid ${flora.rightBorder}`)};
    padding: 32px 24px;
  }

  /* On phones the right pane holds only a decorative preview placeholder; hide
     it so cards stay compact and there's no tall empty color block. */
  @media (max-width: 640px) {
    display: none;
  }
`;

const PreviewPlaceholder = styled.div`
  width: 100%;
  height: ${({ $height }) => $height || 254}px;
  border-radius: 16px;
  background: ${flora.previewFill};
`;

const CopilotSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  padding-bottom: 32px;
`;

// Registers --angle as an animatable <angle> so the gradient can rotate smoothly.
const AngleProperty = createGlobalStyle`
  @property --angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }
`;

const spinAngle = keyframes`
  to {
    --angle: 360deg;
  }
`;

const CopilotCard = styled.div`
  position: relative;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  border-radius: 16px;
  background: ${palette.white};
  padding: 17px 13px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: ${({ $animated }) => ($animated ? 'none' : `1px solid ${flora.cardBorder}`)};

  ${({ $animated }) =>
    $animated &&
    css`
      /* Linear-gradient border ring (purple/400 → red/300) that rotates 3 times, then stops. */
      &::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1.5px;
        background: linear-gradient(var(--angle, 0deg), ${palette.purple[400]}, ${palette.red[300]});
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: exclude;
        animation: ${spinAngle} 2.5s linear 3 forwards;
        pointer-events: none;
      }

      @media (prefers-reduced-motion: reduce) {
        &::before {
          animation: none;
        }
      }
    `}
`;

const CopilotCardTitle = styled.div`
  display: flex;
  gap: 8px;
  align-items: baseline;
  flex-wrap: wrap;
  padding-right: 28px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3130;

  strong {
    font-weight: 600;
  }

  span {
    font-weight: 400;
  }
`;

const CopilotCardIcon = styled.span`
  position: absolute;
  top: 15px;
  right: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $color }) => $color || '#8d59b1'};
`;

const QuickPrompts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
`;

const SuggestionPill = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: #2f3130;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  /* Cursor-following radial glow, revealed on hover. Graceful defaults
     (center of pill) mean it still works before JS sets --glow-x/--glow-y. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(141, 89, 177, 0.35),
      rgba(169, 192, 240, 0.18) 45%,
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
    &::before {
      transition: none;
    }
  }
`;

function GlowPill({ children, ...props }) {
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--glow-x', `${x}%`);
    event.currentTarget.style.setProperty('--glow-y', `${y}%`);
  };

  return (
    <SuggestionPill type="button" onMouseMove={handleMouseMove} {...props}>
      {children}
    </SuggestionPill>
  );
}

const AgentPreview = styled.div`
  width: 100%;
  height: 82px;
  border-radius: 16px;
  background: ${flora.previewFill};
`;

const KnowledgePanel = styled.div`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid ${flora.panelBorder};
  border-radius: 16px;
  padding: 17px;
  background: ${palette.white};
`;

const SourceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
`;

const SourceIconBox = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${flora.iconBg};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${palette.grey[700]};
`;

const SourceDetails = styled.div`
  flex: 1;
  min-width: 0;
`;

const SourceTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${flora.cardBorder};
  margin: 12px 0;
  width: 100%;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;

    button {
      width: auto;
    }
  }
`;

const TicketSections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  padding-bottom: 32px;
`;

const TicketSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const TicketPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid ${flora.panelBorder};
  border-radius: 16px;
  background: ${palette.white};
`;

// "No AI agents yet" panel for the first section's Not started state (766:18295):
// overlapping avatar cluster + muted label in a single-row bordered container.
const NoAgentsPanel = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  min-height: 70px;
  padding: 12px 17px;
  border: 1px solid ${flora.panelBorder};
  border-radius: 16px;
  background: ${palette.white};
`;

const NoAgentsAvatars = styled.img`
  display: block;
  flex-shrink: 0;
  height: 28px;
  width: auto;
`;

const NoAgentsText = styled.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${flora.subtleFg};
`;

const TicketRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

const TicketRowText = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

const TicketRowPrimary = styled.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${({ $muted }) => ($muted ? flora.subtleFg : '#000')};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const TicketRowSecondary = styled.span`
  font-size: 12px;
  line-height: 16px;
  color: ${flora.subtleFg};
`;

const ShareLink = styled.button`
  flex-shrink: 0;
  border: none;
  background: transparent;
  padding: 8px;
  color: ${flora.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  border-radius: 99px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(64, 108, 196, 0.08);
  }
`;

const SmallOutlineButton = styled.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 8px 12px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: transparent;
  color: ${flora.emphasis};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`;

const TeamPanel = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 70px;
  padding: 25px 17px;
  box-sizing: border-box;
  border: 1px solid ${flora.panelBorder};
  border-radius: 16px;
  background: ${palette.white};
`;

const AvatarGroup = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

const Avatar = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 100px;
  border: 1px solid ${palette.white};
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};

  &:not(:last-child) {
    margin-right: -7px;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const TeamEmptyText = styled.span`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.304px;
  color: ${flora.subtleFg};
`;

const knowledgeSources = [
  {
    id: 'crawler-1',
    title: 'AI agent crawler',
    subtitle: 'Crawler · 3 pages',
    action: 'Review',
    icon: GlobeIcon,
    tag: { label: 'Needs review', hue: 'yellow' },
  },
  {
    id: 'help-center',
    title: "Joe's Coffee Help Center",
    subtitle: '1 published · 5 drafts',
    action: 'Review',
    icon: FileDocumentIcon,
    tag: { label: 'Needs review', hue: 'yellow' },
  },
];

function StatusTag({ status }) {
  if (status === 'done') {
    return <DoneTag size="small">Done</DoneTag>;
  }
  if (status === 'next') {
    return <NextTag size="small">In progress</NextTag>;
  }
  return (
    <NotStartedTag hue="grey" size="small">
      Not started
    </NotStartedTag>
  );
}

// Shared "open but done" styling helpers so every expanded card can toggle
// into the done treatment (whole-card gradient, transparent/plain panes).
function doneShellProps(done, baseBorder) {
  if (done) {
    return { $background: doneGradient, $borderColor: flora.cardBorder };
  }
  return { $background: palette.white, ...(baseBorder ? { $borderColor: baseBorder } : {}) };
}

function doneRightProps(done) {
  return done ? { $plain: true, $background: 'transparent' } : {};
}

function DoneActionButton({ done, setDone }) {
  return (
    <BasicButton type="button" onClick={() => setDone(!done)}>
      {done ? 'Mark as not done' : 'Mark as done'}
    </BasicButton>
  );
}

function CollapsedCard({ status, title, description, expanded, onToggle, tag, animateIn }) {
  const isDone = status === 'done';

  return (
    <CardShell
      $borderColor={isDone ? '#c6e8a1' : flora.cardBorder}
      $enter={animateIn}
      $background={
        isDone
          ? 'linear-gradient(167deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(230, 250, 171, 0.2) 92.027%), #fff'
          : palette.white
      }
    >
      <CardHeader type="button" onClick={onToggle} aria-expanded={expanded}>
        <CardHeaderContent>
          {tag || <StatusTag status={status} />}
          <CardTitleGroup>
            <LG tag="h2" style={{ margin: 0, color: flora.titleFg }}>
              {title}
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>{description}</SM>
          </CardTitleGroup>
        </CardHeaderContent>
        <ChevronWrap>{expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}</ChevronWrap>
      </CardHeader>
    </CardShell>
  );
}

const sourceModalMap = {
  'crawler-1': 'crawler',
  'help-center': 'articles',
};

function KnowledgeExpandedCard({ expanded, onToggle, done, setDone }) {
  const [activeModal, setActiveModal] = useState(null);
  // Sources whose review has been completed (Done): their "Needs review" tag is
  // cleared. Keyed by source id.
  const [reviewedIds, setReviewedIds] = useState({});

  const handleSourceAction = (source) => {
    const modal = sourceModalMap[source.id];
    if (modal) setActiveModal(modal);
  };

  if (!expanded) {
    return (
      <CollapsedCard
        status={done ? 'done' : 'not-started'}
        title="Keep answers consistent"
        description="Your content powers answers across AI, agents, and self-service."
        expanded={false}
        onToggle={onToggle}
        animateIn={done}
      />
    );
  }

  return (
    <>
    <CardShell $elevated {...doneShellProps(done)}>
      <CollapseButton type="button" onClick={onToggle} aria-expanded aria-label="Collapse">
        <ChevronUpIcon />
      </CollapseButton>

      <ExpandedCardBody>
        <ExpandedLeft>
          <ExpandedHeader>
            <StatusTag status={done ? 'done' : 'not-started'} />
            <LG tag="h2" style={{ margin: 0, color: flora.defaultFg }}>
              Keep answers consistent
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>
              Your content powers answers across AI, agents, and self-service.
            </SM>
          </ExpandedHeader>

          <KnowledgeSection>
            <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
              Your knowledge
            </MD>

            <KnowledgePanel>
              {knowledgeSources.map((source, index) => {
                const Icon = source.icon;
                return (
                  <div key={source.id}>
                    {index > 0 && <Divider />}
                    <SourceRow>
                      <SourceIconBox>
                        <Icon />
                      </SourceIconBox>
                      <SourceDetails>
                        <SourceTitleRow>
                          <MD style={{ margin: 0, color: palette.grey[900] }}>{source.title}</MD>
                          {source.tag && !reviewedIds[source.id] && (
                            <NeedsReviewTag size="small">{source.tag.label}</NeedsReviewTag>
                          )}
                        </SourceTitleRow>
                        <SM style={{ margin: 0, color: flora.subtleFg }}>
                          {source.subtitle}
                        </SM>
                      </SourceDetails>
                      <SourceLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleSourceAction(source);
                        }}
                      >
                        {source.action}
                      </SourceLink>
                    </SourceRow>
                  </div>
                );
              })}
            </KnowledgePanel>
          </KnowledgeSection>

          <ActionRow>
            <PrimaryButton type="button" onClick={() => setActiveModal('add')}>
              Add knowledge
            </PrimaryButton>
            <DoneActionButton done={done} setDone={setDone} />
          </ActionRow>
        </ExpandedLeft>

        <ExpandedRight {...doneRightProps(done)}>
          <PreviewPlaceholder aria-label="Knowledge preview placeholder" />
        </ExpandedRight>
      </ExpandedCardBody>
    </CardShell>

      {activeModal === 'crawler' && (
        <ReviewCrawlersModal
          onClose={() => setActiveModal(null)}
          onComplete={() => setReviewedIds((prev) => ({ ...prev, 'crawler-1': true }))}
        />
      )}
      {activeModal === 'articles' && (
        <ReviewArticlesModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'add' && (
        <AddKnowledgeModal onClose={() => setActiveModal(null)} />
      )}
    </>
  );
}

const copilotContent = {
  title: 'Give everyone a copilot',
  description: "Your team's got a copilot in their corner.",
};

function CopilotExpandedCard({ expanded, onToggle, done, setDone }) {

  if (!expanded) {
    return (
      <CollapsedCard
        status={done ? 'done' : 'not-started'}
        title={copilotContent.title}
        description={copilotContent.description}
        expanded={false}
        onToggle={onToggle}
        animateIn={done}
      />
    );
  }

  return (
    <CardShell $elevated {...doneShellProps(done)}>
      <CollapseButton type="button" onClick={onToggle} aria-expanded aria-label="Collapse">
        <ChevronUpIcon />
      </CollapseButton>

      <ExpandedCardBody>
        <ExpandedLeft>
          <ExpandedHeader>
            <StatusTag status={done ? 'done' : 'not-started'} />
            <LG tag="h2" style={{ margin: 0, color: flora.defaultFg }}>
              {copilotContent.title}
            </LG>
            <SM style={{ margin: 0, color: flora.defaultFg }}>{copilotContent.description}</SM>
          </ExpandedHeader>

          <CopilotSection>
            <CopilotCard $animated>
              <CopilotCardIcon $color="#8d59b1">
                <SparkleFillIcon />
              </CopilotCardIcon>
              <CopilotCardTitle>
                <strong>Admin Copilot</strong>
                <span>For admins like you</span>
              </CopilotCardTitle>
              <QuickPrompts>
                <GlowPill>What can copilot do?</GlowPill>
                <GlowPill>Review my setup</GlowPill>
                <GlowPill>Help me optimize</GlowPill>
              </QuickPrompts>
            </CopilotCard>

            <CopilotCard>
              <CopilotCardIcon $color="#5568c9">
                <HeadsetSparkleFillIcon />
              </CopilotCardIcon>
              <CopilotCardTitle>
                <strong>Agent copilot</strong>
                <span>For solving tickets</span>
              </CopilotCardTitle>
              <AgentPreview aria-label="Agent copilot preview placeholder" />
            </CopilotCard>
          </CopilotSection>

          <ActionRow style={{ gap: 24 }}>
            <PrimaryButton type="button">See agent copilot in action</PrimaryButton>
            <DoneActionButton done={done} setDone={setDone} />
          </ActionRow>
        </ExpandedLeft>

        <ExpandedRight {...doneRightProps(done)}>
          <PreviewPlaceholder $height={245} aria-label="Copilot preview placeholder" />
        </ExpandedRight>
      </ExpandedCardBody>
    </CardShell>
  );
}

const ticketContent = {
  title: 'Try a real ticket',
  description: 'Bring in a customer email and see how it works in Zendesk.',
};

function TicketExpandedCard({ expanded, onToggle, done, setDone }) {

  if (!expanded) {
    return (
      <CollapsedCard
        status={done ? 'done' : 'not-started'}
        title={ticketContent.title}
        description={ticketContent.description}
        expanded={false}
        onToggle={onToggle}
        animateIn={done}
      />
    );
  }

  return (
    <CardShell $elevated {...doneShellProps(done, '#c6aed7')}>
      <CollapseButton type="button" onClick={onToggle} aria-expanded aria-label="Collapse">
        <ChevronUpIcon />
      </CollapseButton>

      <ExpandedCardBody>
        <ExpandedLeft>
          <ExpandedHeader>
            <StatusTag status={done ? 'done' : 'not-started'} />
            <LG tag="h2" style={{ margin: 0, color: flora.defaultFg }}>
              {ticketContent.title}
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>{ticketContent.description}</SM>
          </ExpandedHeader>

          <TicketSections>
            <TicketSection>
              <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
                Send sample requests
              </MD>
              <TicketPanel>
                <TicketRow>
                  <SourceIconBox>
                    <ZendeskIcon />
                  </SourceIconBox>
                  <TicketRowText>
                    <TicketRowPrimary>Zendesk System Email</TicketRowPrimary>
                    <TicketRowSecondary>support@joecoffee.zendesk.com</TicketRowSecondary>
                  </TicketRowText>
                  <ShareLink type="button">Share</ShareLink>
                </TicketRow>
              </TicketPanel>
            </TicketSection>

            <TicketSection>
              <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
                Bring real customers across channels
              </MD>
              <TicketPanel>
                <TicketRow>
                  <SourceIconBox>
                    <EmailIcon />
                  </SourceIconBox>
                  <TicketRowText>
                    <TicketRowPrimary $muted>No external email yet</TicketRowPrimary>
                  </TicketRowText>
                  <SmallOutlineButton type="button">Connect email</SmallOutlineButton>
                </TicketRow>
                <TicketRow>
                  <SourceIconBox>
                    <ZendeskIcon />
                  </SourceIconBox>
                  <TicketRowText>
                    <TicketRowPrimary>Joe's Coffee Help Center</TicketRowPrimary>
                    <TicketRowSecondary>joescoffee.zendesk.com/hc</TicketRowSecondary>
                  </TicketRowText>
                  <ShareLink type="button">Share</ShareLink>
                </TicketRow>
              </TicketPanel>
            </TicketSection>
          </TicketSections>

          <ActionRow style={{ gap: 24 }}>
            <PrimaryButton type="button">View all tickets</PrimaryButton>
            <DoneActionButton done={done} setDone={setDone} />
          </ActionRow>
        </ExpandedLeft>

        <ExpandedRight {...doneRightProps(done)}>
          <PreviewPlaceholder $height={264} aria-label="Ticket preview placeholder" />
        </ExpandedRight>
      </ExpandedCardBody>
    </CardShell>
  );
}

const teamContent = {
  title: 'Bring in your team',
  description: 'Invite your teammates to jump in and try it for themselves.',
};

function TeamExpandedCard({ expanded, onToggle, done, setDone }) {

  if (!expanded) {
    return (
      <CollapsedCard
        status={done ? 'done' : 'not-started'}
        title={teamContent.title}
        description={teamContent.description}
        expanded={false}
        onToggle={onToggle}
        animateIn={done}
      />
    );
  }

  return (
    <CardShell $elevated {...doneShellProps(done, '#c6aed7')}>
      <CollapseButton type="button" onClick={onToggle} aria-expanded aria-label="Collapse">
        <ChevronUpIcon />
      </CollapseButton>

      <ExpandedCardBody>
        <ExpandedLeft>
          <ExpandedHeader>
            <StatusTag status={done ? 'done' : 'not-started'} />
            <LG tag="h2" style={{ margin: 0, color: flora.defaultFg }}>
              {teamContent.title}
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>{teamContent.description}</SM>
          </ExpandedHeader>

          <TicketSections>
            <TicketSection>
              <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
                Team members
              </MD>
              <TeamPanel>
                <AvatarGroup>
                  <Avatar $bg="#e7e9f8" $fg="#5568c9">
                    <UserSoloIcon />
                  </Avatar>
                  <Avatar $bg="#eff9e6" $fg="#4b7d04">
                    <UserSoloIcon />
                  </Avatar>
                  <Avatar $bg="#faf6da" $fg="#8a6a00">
                    <UserSoloIcon />
                  </Avatar>
                </AvatarGroup>
                <TeamEmptyText>No team members yet</TeamEmptyText>
              </TeamPanel>
            </TicketSection>
          </TicketSections>

          <ActionRow style={{ gap: 24 }}>
            <PrimaryButton type="button">Invite team</PrimaryButton>
            <DoneActionButton done={done} setDone={setDone} />
          </ActionRow>
        </ExpandedLeft>

        <ExpandedRight {...doneRightProps(done)}>
          <PreviewPlaceholder $height={264} aria-label="Team preview placeholder" />
        </ExpandedRight>
      </ExpandedCardBody>
    </CardShell>
  );
}

const easyOnesContent = {
  title: 'Start with AI answering questions',
  description: 'Ask your AI agent a few questions and see how it handles them.',
};

const easyOnesAgents = [
  { id: 'messaging', title: 'via Chat', channel: 'Channel: Messaging' },
  { id: 'email', title: 'via Email', channel: 'Channel: Email' },
];

// First section ("Let AI take the easy ones"). On a plain/direct load this
// renders open with an "In progress" status and stays static — no animation,
// no auto-advance. The welcome-flow completion drives the separate top-section
// drop-in (TrialTopSection) instead of transforming this card.
function EasyOnesCard({ expanded, onToggle, status = 'next' }) {
  const [askOpen, setAskOpen] = useState(false);

  if (!expanded) {
    return (
      <CollapsedCard
        status={status}
        title={easyOnesContent.title}
        description={easyOnesContent.description}
        expanded={false}
        onToggle={onToggle}
      />
    );
  }

  // Not started state (Figma 766:18295): a "No AI agents yet" panel with the
  // overlapping agent avatars and "Create an AI agent" / "Mark as not done".
  if (status === 'not-started') {
    return (
      <CardShell $background={palette.white} $borderColor={flora.cardBorder} $elevated>
        <CollapseButton type="button" onClick={onToggle} aria-expanded aria-label="Collapse">
          <ChevronUpIcon />
        </CollapseButton>

        <ExpandedCardBody>
          <ExpandedLeft>
            <ExpandedHeader>
              <StatusTag status="not-started" />
              <LG tag="h2" style={{ margin: 0, color: flora.emphasis }}>
                {easyOnesContent.title}
              </LG>
              <SM style={{ margin: 0, color: flora.descFg }}>{easyOnesContent.description}</SM>
            </ExpandedHeader>

            <TicketSections>
              <TicketSection>
                <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
                  Where you can test your AI agent
                </MD>
                <NoAgentsPanel>
                  <NoAgentsAvatars src={noAiAgentsAvatars} alt="" />
                  <NoAgentsText>No AI agents yet</NoAgentsText>
                </NoAgentsPanel>
              </TicketSection>
            </TicketSections>

            <ActionRow>
              <PrimaryButton type="button">Create an AI agent</PrimaryButton>
              <BasicButton type="button">Mark as not done</BasicButton>
            </ActionRow>
          </ExpandedLeft>

          <ExpandedRight>
            <PreviewPlaceholder $height={254} aria-label="AI agents preview placeholder" />
          </ExpandedRight>
        </ExpandedCardBody>
      </CardShell>
    );
  }

  return (
    <>
    <CardShell $background={palette.white} $borderColor={flora.cardBorder} $elevated>
      <CollapseButton type="button" onClick={onToggle} aria-expanded aria-label="Collapse">
        <ChevronUpIcon />
      </CollapseButton>

      <ExpandedCardBody>
        <ExpandedLeft>
          <ExpandedHeader>
            <StatusTag status={status} />
            <LG tag="h2" style={{ margin: 0, color: flora.emphasis }}>
              {easyOnesContent.title}
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>{easyOnesContent.description}</SM>
          </ExpandedHeader>

          <TicketSections>
            <TicketSection>
              <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
                Where you can test your AI agent
              </MD>
              <TicketPanel>
                {easyOnesAgents.map((agent, index) => (
                  <div key={agent.id} style={{ width: '100%' }}>
                    {index > 0 && <Divider style={{ margin: '0 0 12px' }} />}
                    <TicketRow>
                      <SourceIconBox>
                        <GlobeIcon />
                      </SourceIconBox>
                      <TicketRowText>
                        <TicketRowPrimary>{agent.title}</TicketRowPrimary>
                        <TicketRowSecondary>{agent.channel}</TicketRowSecondary>
                      </TicketRowText>
                      <ShareLink type="button">Share</ShareLink>
                    </TicketRow>
                  </div>
                ))}
              </TicketPanel>
            </TicketSection>
          </TicketSections>

          <ActionRow>
            <OutlineButton type="button" onClick={() => setAskOpen(true)}>
              Ask AI agent a question
            </OutlineButton>
          </ActionRow>
        </ExpandedLeft>

        <ExpandedRight>
          <PreviewPlaceholder $height={254} aria-label="AI agents preview placeholder" />
        </ExpandedRight>
      </ExpandedCardBody>
    </CardShell>

      {askOpen && <AskAgentModal onClose={() => setAskOpen(false)} />}
    </>
  );
}

// Data for the welcome-flow top section (Figma 801:27494) "Your AI agents" panel.
const trialTopAgents = [
  { id: 'email', primary: 'AI agent', channel: 'Channel: Email' },
  { id: 'messaging', primary: 'AI agent', channel: 'Channel: Messaging' },
];

// TrialTopSection — the celebratory "done" card (Figma 801:27494) that drops in
// as the launchpad's TOP section after the user completes the welcome flow. It
// mirrors an expanded launchpad section card (done gradient, status "Done",
// "Your AI agents" panel, action buttons, preview pane) and is fully
// self-contained: it manages its own collapse state and "Ask agent" modal.
export function TrialTopSection({ expanded: expandedProp, onToggle: onToggleProp }) {
  // Controlled when the launchpad passes expanded/onToggle (so the post-drop-in
  // timer can collapse it and open Knowledge); uncontrolled + expanded when used
  // by the FLIP flight clone and the modal morph (which always show it open).
  const isControlled = expandedProp !== undefined;
  const [internalExpanded, setInternalExpanded] = useState(true);
  const expanded = isControlled ? expandedProp : internalExpanded;
  const [askOpen, setAskOpen] = useState(false);
  const toggle = isControlled
    ? onToggleProp
    : () => setInternalExpanded((value) => !value);

  if (!expanded) {
    return (
      <CollapsedCard
        status="done"
        title="Look at that, you have an AI agent!"
        description="Ask your AI agent a few questions and see how it handles them."
        expanded={false}
        onToggle={toggle}
        animateIn
      />
    );
  }

  return (
    <>
      <CardShell $background={doneGradient} $borderColor={flora.cardBorder} $elevated $noEntrance>
        <CollapseButton type="button" onClick={toggle} aria-expanded aria-label="Collapse">
          <ChevronUpIcon />
        </CollapseButton>

        <ExpandedCardBody>
          <ExpandedLeft>
            <ExpandedHeader>
              <StatusTag status="done" />
              <LG tag="h2" style={{ margin: 0, color: flora.emphasis }}>
                Look at that, you have an AI agent!
              </LG>
              <SM style={{ margin: 0, color: flora.descFg }}>
                Ask your AI agent a few questions and see how it handles them.
              </SM>
            </ExpandedHeader>

            <TicketSections>
              <TicketSection>
                <SectionHeaderRow>
                  <MD isBold style={{ margin: 0, color: '#000' }}>
                    Your AI agents
                  </MD>
                  <ManageLink href="#" onClick={(event) => event.preventDefault()}>
                    Manage AI agents
                    <NewWindowIcon style={{ width: 14, height: 14 }} />
                  </ManageLink>
                </SectionHeaderRow>
                <TicketPanel>
                  {trialTopAgents.map((agent, index) => (
                    <div key={agent.id} style={{ width: '100%' }}>
                      {index > 0 && <Divider style={{ margin: '0 0 12px' }} />}
                      <TicketRow>
                        <SourceIconBox>
                          <GlobeIcon />
                        </SourceIconBox>
                        <TicketRowText>
                          <TicketRowPrimary>{agent.primary}</TicketRowPrimary>
                          <TicketRowSecondary>{agent.channel}</TicketRowSecondary>
                        </TicketRowText>
                        <ShareLink type="button">Edit</ShareLink>
                      </TicketRow>
                    </div>
                  ))}
                </TicketPanel>
              </TicketSection>
            </TicketSections>

            <ActionRow>
              <OutlineButton type="button" onClick={() => setAskOpen(true)}>
                Ask AI agent a question
              </OutlineButton>
            </ActionRow>
          </ExpandedLeft>

          <ExpandedRight $plain $background="transparent">
            <PreviewPlaceholder $height={254} aria-label="AI agents preview placeholder" />
          </ExpandedRight>
        </ExpandedCardBody>
      </CardShell>

      {askOpen && <AskAgentModal onClose={() => setAskOpen(false)} />}
    </>
  );
}

// Total launchpad sections the progress tracker counts against (one section —
// "Watch your AI agent" — is currently commented out, but the denominator
// stays 6 per the intended launchpad).
const TOTAL_SECTIONS = 6;
// Section ids (besides the first section) that own a done state and count toward
// progress. The first section's done is driven by the welcome-flow drop-in.
const DONE_SECTION_IDS = ['knowledge', 'copilot', 'try-ticket', 'bring-team'];
// Hold after the top section lands before it collapses and Knowledge opens.
const POST_DROPIN_HOLD_MS = 2000;

export function LaunchpadMainContent({
  dropInKey = 0,
  topSectionReady = true,
  firstSlotRef,
  welcomeActive = false,
  firstSectionStatus = 'next',
}) {
  // First section ("Let AI take the easy ones") is open on load.
  const [expandedId, setExpandedId] = useState('done');

  // Per-section done state, centralized here so the header progress tracker can
  // count how many sections are done and update live. Keyed by section id.
  const [doneMap, setDoneMap] = useState({});
  const setSectionDone = useCallback((id, value) => {
    setDoneMap((prev) => {
      const next = typeof value === 'function' ? value(prev[id]) : value;
      if (Boolean(prev[id]) === Boolean(next)) return prev;
      return { ...prev, [id]: next };
    });
  }, []);

  // Capture dropInKey as it was AT MOUNT and derive the swap DURING render (no
  // effect), so the in-flow TrialTopSection is present in the SAME commit App
  // bumps dropInKey — App can then measure its rect for the FLIP flight. We only
  // treat a genuine INCREMENT beyond the mount value as a completion, so this is
  // false on first render / remount / plain load (which may reuse a stale,
  // already-incremented key) and immune to StrictMode's double-invoke — plain
  // loads never show the top section or trigger the flight.
  const mountDropKeyRef = useRef(dropInKey);
  const showTopSection = dropInKey > mountDropKeyRef.current;

  // Progress: the first section counts as done once the drop-in has landed; the
  // rest come from doneMap. Denominator is fixed at TOTAL_SECTIONS.
  const doneCount =
    (showTopSection ? 1 : 0) +
    DONE_SECTION_IDS.reduce((sum, id) => sum + (doneMap[id] ? 1 : 0), 0);
  const progressPct = Math.min(100, (doneCount / TOTAL_SECTIONS) * 100);

  // Completion flow: once the first section is done (drop-in landed) AND every
  // markable section is done, celebrate (Figma 812:28027) → "Keep going" opens
  // the plan comparison (664:68580) → "Not now" reloads the page skeleton.
  const allDone = showTopSection && DONE_SECTION_IDS.every((id) => doneMap[id]);
  const [completionStage, setCompletionStage] = useState(null); // null | 'nice-work' | 'plans'
  const [showSkeleton, setShowSkeleton] = useState(false);
  const completionShownRef = useRef(false);

  useEffect(() => {
    if (allDone && !completionShownRef.current) {
      completionShownRef.current = true;
      setCompletionStage('nice-work');
    }
  }, [allDone]);

  // After the top section morphs in and lands (showTopSection && topSectionReady,
  // true for both the FLIP path once the flight completes and the reduced-motion
  // in-place path), hold 2s, then collapse the top section to its "Done" tile and
  // auto-open "Keep answers consistent". Deps only flip true once per genuine
  // drop-in, so this never fires on plain loads and runs a single time; the
  // timeout is cleared on unmount / re-trigger.
  useEffect(() => {
    if (!showTopSection || !topSectionReady) return undefined;
    const timer = window.setTimeout(() => {
      setExpandedId('knowledge');
    }, POST_DROPIN_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [showTopSection, topSectionReady]);

  const toggle = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  // "Not now" from the plan comparison reloads the launchpad into a skeleton.
  if (showSkeleton) {
    return <LaunchpadSkeleton />;
  }

  return (
    <ContentArea>
      <AngleProperty />
      <PageHeaderRow>
        <HeaderLeft>
          <SM style={{ margin: 0, color: palette.grey[600] }}>Launchpad</SM>
          <XL tag="h1" style={{ margin: 0, fontSize: '26px', lineHeight: '32px' }}>
            A few more steps to faster resolutions
          </XL>
          <MD style={{ margin: 0 }}>See what your Zendesk trial can do.</MD>
        </HeaderLeft>

        <ProgressSection>
          <MD isBold style={{ margin: 0, color: palette.grey[800] }}>
            {doneCount} of {TOTAL_SECTIONS} completed
          </MD>
          <ProgressTrack>
            <ProgressFill style={{ width: `${progressPct}%` }} />
          </ProgressTrack>
        </ProgressSection>
      </PageHeaderRow>

      <CardsStack>
        {/* First-section slot: after the welcome flow completes, the "Done" top
            section (TrialTopSection, Figma 801:27494) REPLACES EasyOnesCard in
            place. During the FLIP flight it's rendered but hidden (opacity 0) so
            it reserves the exact final layout for App to measure, then revealed
            (topSectionReady) at the landing frame — no duplicate, no separate
            entrance. On a plain load it's the static open "In progress"
            EasyOnesCard. */}
        {showTopSection ? (
          <div ref={firstSlotRef} style={{ opacity: topSectionReady ? 1 : 0 }}>
            <TrialTopSection
              expanded={expandedId === 'done'}
              onToggle={() => toggle('done')}
            />
          </div>
        ) : welcomeActive ? (
          // Welcome flow is up over the launchpad (pre-completion): keep the
          // first slot empty until the morph lands the "Done" section into it.
          // The old "In progress" EasyOnesCard must not show behind the scrim.
          null
        ) : (
          <EasyOnesCard
            expanded={expandedId === 'done'}
            onToggle={() => toggle('done')}
            status={firstSectionStatus}
          />
        )}

        <KnowledgeExpandedCard
          expanded={expandedId === 'knowledge'}
          onToggle={() => toggle('knowledge')}
          done={!!doneMap.knowledge}
          setDone={(value) => setSectionDone('knowledge', value)}
        />

        {/* <CollapsedCard
          status="not-started"
          title="Watch your AI agent solve questions"
          description="Your content powers answers across AI, agents, and self-service."
          expanded={expandedId === 'watch-ai'}
          onToggle={() => toggle('watch-ai')}
        /> */}

        <CopilotExpandedCard
          expanded={expandedId === 'copilot'}
          onToggle={() => toggle('copilot')}
          done={!!doneMap.copilot}
          setDone={(value) => setSectionDone('copilot', value)}
        />

        <TicketExpandedCard
          expanded={expandedId === 'try-ticket'}
          onToggle={() => toggle('try-ticket')}
          done={!!doneMap['try-ticket']}
          setDone={(value) => setSectionDone('try-ticket', value)}
        />

        <TeamExpandedCard
          expanded={expandedId === 'bring-team'}
          onToggle={() => toggle('bring-team')}
          done={!!doneMap['bring-team']}
          setDone={(value) => setSectionDone('bring-team', value)}
        />
      </CardsStack>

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

export default LaunchpadMainContent;
