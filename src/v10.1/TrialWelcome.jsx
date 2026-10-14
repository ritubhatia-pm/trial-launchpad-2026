import { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import ZendeskIcon from '@zendeskgarden/svg-icons/src/16/zendesk-stroke.svg?react';
import CheckCircleIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import heroImage from '../assets/trial-welcome-hero.jpg';
import { SetupBeatVisual } from './WorkSetupTheater';
import { buildDomainProfile } from './domainProfile';

const palette = PALETTE;

// Flora design tokens pulled from the Figma frame (node 735:49678).
const flora = {
  titleFg: '#2f3941',
  descFg: '#5c6970',
  labelFg: '#2f3941',
  linkFg: '#1f73b7',
  emphasis: '#2f3130',
  inputBorder: '#d8dcde',
  inputFocusBorder: '#1f73b7',
  placeholderFg: '#68737d',
  footerBorder: '#e8eaec',
  logoFg: '#03363d',
  successFg: '#037f52',
  chatBubbleBg: '#f3f4f4',
  heroGradient:
    'linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)',
};

// One beat at a time — message, then visual, then done — so motion stays calm.
const TIMING = {
  normal: { initialDelay: 500, revealStagger: 4200, spin: 3400, hold: 700 },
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

const messageIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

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

const HelperText = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: ${flora.descFg};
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

  &:hover:not(:disabled) {
    background: #1f2120;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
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

/* ---- Conversational setup theater -------------------------------------- */

const SetupCard = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 640px;
  min-height: 520px;
  max-height: min(760px, calc(100dvh - 40px));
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

const ConversationStream = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 8px 20px 24px;
  overflow-y: auto;
  background: ${palette.white};

  @media (max-width: 480px) {
    padding: 4px 16px 20px;
    gap: 14px;
  }
`;

const ChatTurn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: ${messageIn} 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ChatBubble = styled.div`
  align-self: flex-start;
  max-width: 92%;
  padding: 12px 14px;
  border-radius: 16px 16px 16px 4px;
  background: #f3f4f4;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${flora.titleFg};
`;

const VisualAid = styled.div`
  width: 100%;
  height: 240px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  background: #e8eef6;

  @media (max-width: 480px) {
    height: 200px;
  }
`;

const ChatDone = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 99px;
  background: #eef8f1;
  color: ${flora.successFg};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;

  svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }
`;

function ConversationalSetup({ onComplete, websiteUrl }) {
  const profile = useMemo(() => buildDomainProfile(websiteUrl), [websiteUrl]);
  const steps = profile.setupBeats;
  const [statuses, setStatuses] = useState(() => steps.map(() => 'hidden'));
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const conversationEndRef = useRef(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [statuses]);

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
        }, revealAt),
      );
      timers.push(
        setTimeout(() => {
          setStatuses((prev) => {
            const next = [...prev];
            next[i] = 'done';
            return next;
          });
        }, revealAt + spinMs),
      );
    });

    const lastCheckAt = initialDelay + (steps.length - 1) * revealStagger + spinMs;
    const fadeMs = prefersReduced ? 0 : holdMs;
    timers.push(
      setTimeout(() => {
        setExiting(true);
      }, lastCheckAt),
    );
    timers.push(
      setTimeout(() => {
        onCompleteRef.current?.(websiteUrl);
      }, lastCheckAt + fadeMs),
    );

    return () => timers.forEach(clearTimeout);
  }, [steps, websiteUrl]);

  const activeIndex = statuses.reduce(
    (last, status, i) => (status !== 'hidden' ? i : last),
    -1,
  );
  const stepNumber = Math.max(1, activeIndex + 1);

  return (
    <SetupCard
      role="dialog"
      aria-labelledby="trial-setup-title"
      aria-busy="true"
      $exiting={exiting}
    >
      <LoadingMasthead>
        <MastheadLeft>
          <Logo aria-hidden="true">
            <ZendeskIcon />
          </Logo>
          <MastheadCopy>
            <LoadingHeading id="trial-setup-title">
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

      <ConversationStream aria-live="polite" aria-relevant="additions">
        {steps.map((beat, i) => {
          if (statuses[i] === 'hidden') return null;
          const isLoading = statuses[i] === 'loading';
          const isDone = statuses[i] === 'done';

          return (
            <ChatTurn key={beat.short}>
              <ChatBubble>{beat.chat}</ChatBubble>
              {/* Only the active step shows its visual — one focus at a time. */}
              {isLoading ? (
                <VisualAid aria-hidden="true">
                  <SetupBeatVisual
                    beatIndex={i}
                    profile={profile}
                    active
                    durationMs={TIMING.normal.spin}
                  />
                </VisualAid>
              ) : null}
              {isDone ? (
                <ChatDone>
                  <CheckCircleIcon aria-hidden="true" />
                  {beat.done}
                </ChatDone>
              ) : null}
            </ChatTurn>
          );
        })}
        <div ref={conversationEndRef} />
      </ConversationStream>
    </SetupCard>
  );
}

function WelcomeModal({ url, setUrl, profile, onConfirm, onSkip }) {
  const name = profile.userName === 'there' ? null : profile.userName;

  return (
    <ModalCard role="dialog" aria-labelledby="trial-welcome-title">
      <LeftPane>
        <LogoRow>
          <Logo aria-hidden="true">
            <ZendeskIcon />
          </Logo>
        </LogoRow>
        <LeftBody>
          <IntroBlock>
            <Heading id="trial-welcome-title">
              {name ? `Hi ${name} — let's set up your trial` : `Let's set up your trial`}
            </Heading>
            <MobileHero>
              <HeroImg
                src={heroImage}
                alt="Two people smiling while looking at a phone together"
              />
            </MobileHero>
            <Description>
              Confirm your website and we&rsquo;ll tailor knowledge, tickets, and an AI
              agent to {profile.brand}.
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
                  if (url.trim()) onConfirm();
                }
              }}
              autoFocus
            />
            <HelperText>
              Setup uses this site to draft content that matches what you do.
            </HelperText>
            <InlineLink type="button">Add content manually</InlineLink>
          </InputSection>
        </LeftBody>

        <Footer>
          <SkipButton type="button" onClick={onSkip}>
            Skip
          </SkipButton>
          <NextButton type="button" onClick={onConfirm} disabled={!url.trim()}>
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
  );
}

export function TrialWelcome({ onComplete, onSkip }) {
  const [url, setUrl] = useState('joescoffee.com');
  const [phase, setPhase] = useState('welcome'); // welcome | setup
  const profile = useMemo(() => buildDomainProfile(url), [url]);

  const handleConfirm = () => {
    if (url.trim()) setPhase('setup');
  };

  if (phase === 'setup') {
    return createPortal(
      <Stage>
        <ConversationalSetup onComplete={onComplete} websiteUrl={url} />
      </Stage>,
      document.body,
    );
  }

  return createPortal(
    <Stage>
      <WelcomeModal
        url={url}
        setUrl={setUrl}
        profile={profile}
        onConfirm={handleConfirm}
        onSkip={onSkip}
      />
    </Stage>,
    document.body,
  );
}

export default TrialWelcome;
