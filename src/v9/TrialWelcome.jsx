import { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import ZendeskIcon from '@zendeskgarden/svg-icons/src/16/zendesk-stroke.svg?react';
import heroImage from '../assets/trial-welcome-hero.jpg';
import { WorkSetupTheater } from './WorkSetupTheater';
import { buildDomainProfile } from './domainProfile';

const palette = PALETTE;

// Flora design tokens pulled from the Figma frame (node 735:49678).
const flora = {
  titleFg: '#2f3941', // grey/800 (heading)
  descFg: '#5c6970', // fg/subtle (body copy)
  labelFg: '#2f3941', // Medium/Bold field label
  linkFg: '#1f73b7', // fg/primary (Skip + "Add content manually")
  emphasis: '#2f3130', // button/bg emphasis (Next)
  inputBorder: '#d8dcde', // border/default
  inputFocusBorder: '#1f73b7', // border/primaryEmphasis
  placeholderFg: '#68737d', // fg placeholder
  footerBorder: '#e8eaec', // border/subtle
  logoFg: '#03363d', // Zendesk brand mark
  successFg: '#037f52', // fg/success (completed load-item check icon)
  spinnerTrack: 'rgba(41, 50, 57, 0.16)', // fg/default @ low alpha for spinner track
  // Right pane: 138deg gradient over the azure/100 base from the design.
  heroGradient:
    'linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)',
};

// Loading copy matches the Launchpad setup work. Each step drives a product
// "work theater" beat on the right (article → knowledge list → ticket → agent).
const LOAD_STEPS = [
  {
    label: 'Finding the best content to create an overview article',
    short: 'Overview',
    visual: 'overview',
  },
  {
    label: 'Generating additional knowledge center articles',
    short: 'Knowledge',
    visual: 'articles',
  },
  {
    label: 'Customizing your first ticket experience',
    short: 'Ticket',
    visual: 'ticket',
  },
  {
    label: 'Configuring your first AI agent',
    short: 'AI agent',
    visual: 'agent',
  },
];

// Progressive-disclosure timing (ms). Each beat has room to show work being
// created before the next checklist item lands.
const TIMING = {
  normal: { initialDelay: 300, revealStagger: 3600, spin: 3200, hold: 800 },
  reduced: { initialDelay: 20, revealStagger: 70, spin: 90, hold: 150 },
};

const scrimFadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const cardPopIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

// A full-viewport modal scrim that obscures the entire app behind the welcome
// card. Rendered via a portal to <body> (see TrialWelcome) so it sits above the
// whole app chrome — including the TopBar (z-index 10) and the home button —
// rather than being trapped inside MainContainer's stacking context.
const Stage = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 40px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow-y: auto;
  animation: ${scrimFadeIn} 0.24s ease-out both;

  /* Phone: sit the sheet near the bottom so the actions are in thumb reach,
     with a 5% gap above the screen edge (or the home indicator, if taller). */
  @media (max-width: 860px) {
    align-items: flex-end;
    padding: 16px 16px max(5vh, env(safe-area-inset-bottom, 0px));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ModalCard = styled.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${palette.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${cardPopIn} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const LeftPane = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`;

const LogoRow = styled.div`
  display: flex;
  flex-shrink: 0;
  padding: 28px 40px 0;

  @media (max-width: 480px) {
    padding: 20px 20px 0;
  }
`;

const LeftBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  gap: 24px;
  padding: 48px 40px 32px;

  @media (max-width: 480px) {
    gap: 16px;
    padding: 24px 20px 16px;
  }
`;

const Logo = styled.span`
  display: inline-flex;
  color: ${flora.logoFg};

  svg {
    width: 45px;
    height: 45px;
  }
`;

const IntroBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`;

const Heading = styled.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${flora.titleFg};
`;

const Description = styled.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${flora.descFg};
`;

const InputSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`;

const FieldLabel = styled.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${flora.labelFg};
`;

const UrlInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${flora.inputBorder};
  border-radius: 4px;
  background: ${palette.white};
  color: ${flora.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${flora.placeholderFg};
  }

  &:hover {
    border-color: #c2c8cc;
  }

  &:focus {
    border-color: ${flora.inputFocusBorder};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }
`;

const InlineLink = styled.button`
  align-self: flex-start;
  margin-top: 4px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${flora.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${flora.footerBorder};
`;

const SkipButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${flora.linkFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(31, 115, 183, 0.08);
  }
`;

const NextButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${flora.emphasis};
  color: ${palette.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #1f2120;
  }
`;

const RightPane = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 52%;
  min-width: 0;
  padding: 30px;
  background: ${flora.heroGradient};

  @media (max-width: 860px) {
    display: none;
  }
`;

const HeroFrame = styled.div`
  width: 100%;
  max-width: 370px;
  aspect-ratio: 370 / 494;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);

  @media (max-width: 860px) {
    max-width: 320px;
    aspect-ratio: 16 / 10;
  }
`;

const MobileHero = styled(HeroFrame)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`;

const HeroImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

// ---- Loading state: stage-first personalization theater -----------------

const LoadingCard = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 960px;
  min-height: 560px;
  max-height: min(780px, calc(100dvh - 40px));
  box-sizing: border-box;
  background: ${palette.white};
  border-radius: 16px;
  box-shadow: 0 24px 40px rgba(10, 13, 14, 0.18);
  overflow: hidden;
  animation: ${({ $exiting }) =>
    $exiting ? 'none' : css`${cardPopIn} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both`};
  opacity: ${({ $exiting }) => ($exiting ? 0 : 1)};
  transform: ${({ $exiting }) => ($exiting ? 'translateY(10px) scale(0.985)' : 'none')};
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: ${({ $exiting }) => ($exiting ? 'none' : 'auto')};

  @media (max-width: 860px) {
    max-width: 600px;
    min-height: 0;
    max-height: calc(100dvh - max(5vh, env(safe-area-inset-bottom, 0px)) - 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

const LoadingMasthead = styled.header`
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px 10px;
  border-bottom: 1px solid ${flora.footerBorder};
  background: ${palette.white};
`;

const MastheadLeft = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
`;

const MastheadCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

const LoadingHeading = styled.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${flora.titleFg};
`;

const MastheadMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

const DomainPill = styled.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: #eef5fb;
  color: ${flora.linkFg};
  font-size: 12px;
  font-weight: 600;
`;

const StepBadge = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: 99px;
  background: #f3f4f4;
  color: ${flora.titleFg};
  font-size: 12px;
  font-weight: 600;
`;

const LoadingStage = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
`;

const ProgressTrack = styled.div`
  flex-shrink: 0;
  display: flex;
  gap: 5px;
  padding: 0 20px 12px;
`;

const ProgressSeg = styled.span`
  flex: 1;
  height: 3px;
  border-radius: 99px;
  background: ${({ $state }) =>
    $state === 'done' || $state === 'loading' ? flora.successFg : '#e8eaec'};
  opacity: ${({ $state }) => ($state === 'loading' ? 0.55 : 1)};
  transition: background-color 280ms ease, opacity 280ms ease;
`;

function TrialWelcomeLoading({ onComplete, websiteUrl }) {
  const steps = LOAD_STEPS;
  const profile = useMemo(() => buildDomainProfile(websiteUrl), [websiteUrl]);
  // 'hidden' | 'loading' | 'done' per item.
  const [statuses, setStatuses] = useState(() => steps.map(() => 'hidden'));
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { initialDelay, revealStagger, spin: spinMs, hold: holdMs } = prefersReduced
      ? TIMING.reduced
      : TIMING.normal;

    setStatuses(steps.map(() => 'hidden'));
    const timers = [];
    steps.forEach((_, i) => {
      const revealAt = initialDelay + i * revealStagger;
      timers.push(
        setTimeout(() => {
          setStatuses((prev) => {
            const next = [...prev];
            next[i] = 'loading';
            return next;
          });
        }, revealAt)
      );
      timers.push(
        setTimeout(() => {
          setStatuses((prev) => {
            const next = [...prev];
            next[i] = 'done';
            return next;
          });
        }, revealAt + spinMs)
      );
    });

    const lastCheckAt = initialDelay + (steps.length - 1) * revealStagger + spinMs;
    const fadeMs = prefersReduced ? 0 : holdMs;
    timers.push(
      setTimeout(() => {
        setExiting(true);
      }, lastCheckAt)
    );
    timers.push(
      setTimeout(() => {
        onCompleteRef.current?.();
      }, lastCheckAt + fadeMs)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  const activeIndex = statuses.reduce(
    (last, status, i) => (status !== 'hidden' ? i : last),
    -1,
  );
  const stepNumber = Math.max(1, activeIndex + 1);

  return (
    <LoadingCard
      role="dialog"
      aria-labelledby="trial-loading-title"
      aria-busy="true"
      $exiting={exiting}
    >
      <LoadingMasthead>
        <MastheadLeft>
          <Logo aria-hidden="true">
            <ZendeskIcon />
          </Logo>
          <MastheadCopy>
            <LoadingHeading id="trial-loading-title">
              Building a trial for {profile.brand}
            </LoadingHeading>
            <MastheadMeta>
              <DomainPill>{profile.host}</DomainPill>
            </MastheadMeta>
          </MastheadCopy>
        </MastheadLeft>
        <StepBadge aria-label={`Step ${stepNumber} of ${steps.length}`}>
          {stepNumber} of {steps.length}
        </StepBadge>
      </LoadingMasthead>

      <ProgressTrack aria-hidden="true">
        {steps.map((step, i) => (
          <ProgressSeg key={step.short} $state={statuses[i]} />
        ))}
      </ProgressTrack>

      <LoadingStage>
        <WorkSetupTheater
          activeIndex={activeIndex}
          statuses={statuses}
          durationMs={TIMING.normal.spin}
          websiteUrl={websiteUrl}
        />
      </LoadingStage>
    </LoadingCard>
  );
}

export function TrialWelcome({ onComplete, onSkip }) {
  const [url, setUrl] = useState('joescoffee.com');
  const [phase, setPhase] = useState('welcome');

  const proceed = () => {
    if (url.trim()) setPhase('loading');
  };

  if (phase === 'loading') {
    return createPortal(
      <Stage>
        <TrialWelcomeLoading onComplete={onComplete} websiteUrl={url} />
      </Stage>,
      document.body,
    );
  }

  return createPortal(
    <Stage>
      <ModalCard role="dialog" aria-labelledby="trial-welcome-title">
        <LeftPane>
          <LogoRow>
            <Logo aria-hidden="true">
              <ZendeskIcon />
            </Logo>
          </LogoRow>
          <LeftBody>
            <IntroBlock>
              <Heading id="trial-welcome-title">Let&rsquo;s get your Zendesk ready</Heading>
              <MobileHero>
                <HeroImg
                  src={heroImage}
                  alt="Two people smiling while looking at a phone together"
                />
              </MobileHero>
              <Description>
                Just add your website and we&rsquo;ll customize your trial with tickets and info
                that match what you do.
              </Description>
            </IntroBlock>

            <InputSection>
              <FieldLabel htmlFor="trial-welcome-url">Website URL</FieldLabel>
              <UrlInput
                id="trial-welcome-url"
                type="url"
                placeholder="https://joescoffee.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    proceed();
                  }
                }}
                autoFocus
              />
              <InlineLink type="button">Add content manually</InlineLink>
            </InputSection>
          </LeftBody>

          <Footer>
            <SkipButton type="button" onClick={onSkip}>Skip</SkipButton>
            <NextButton type="button" onClick={proceed}>
              Next
            </NextButton>
          </Footer>
        </LeftPane>

        <RightPane>
          <HeroFrame>
            <HeroImg
              src={heroImage}
              alt="Two people smiling while looking at a phone together"
            />
          </HeroFrame>
        </RightPane>
      </ModalCard>
    </Stage>,
    document.body,
  );
}

export default TrialWelcome;
