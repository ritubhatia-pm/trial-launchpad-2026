import { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { Button, Input, Modal } from '@zendesk-ui/react-components';
import { tone, type } from './flora';

const suggestIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.86);
  }
  65% {
    opacity: 1;
    transform: scale(1.06);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

/** Hand-off from onboarding: the agent takes focus, overshoots, and settles. */
const agentArrive = keyframes`
  0% {
    opacity: 0.2;
    transform: translateY(72px) scale(0.84);
    filter: blur(14px);
    box-shadow:
      0 40px 96px rgba(10, 13, 14, 0.3),
      0 0 0 0 color-mix(in srgb, var(--agent-accent) 0%, transparent);
  }
  58% {
    opacity: 1;
    transform: translateY(-7px) scale(1.018);
    filter: blur(0);
    box-shadow:
      0 32px 80px rgba(10, 13, 14, 0.26),
      0 0 0 14px color-mix(in srgb, var(--agent-accent) 18%, transparent);
  }
  76% {
    transform: translateY(2px) scale(0.996);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
    box-shadow:
      0 24px 64px rgba(10, 13, 14, 0.22),
      0 0 0 28px transparent;
  }
`;

const glowBloom = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.72, 0.32);
  }
  62% {
    opacity: 1;
    transform: scale(1.08, 1.14);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

/** Default Zendesk setup purple when a brand accent isn’t available. */
const DEFAULT_AGENT_ACCENT = '#6929c4';

/** Suggestions arrive together, one second after the modal is on screen. */
const SUGGEST_AT_MS = 1000;

const ChatModal = styled(Modal)`
  && {
    display: flex;
    flex-direction: column;
    width: min(544px, calc(100vw - 32px));
    height: 626px;
    max-height: calc(100vh - 48px);
    overflow: hidden;
    border-radius: ${({ theme }) => theme.borderRadii.lg};
    --agent-accent: ${({ $accent }) => $accent || DEFAULT_AGENT_ACCENT};
    ${({ $entrance }) =>
      $entrance &&
      css`
        animation: ${agentArrive} 0.95s cubic-bezier(0.16, 1, 0.3, 1) both;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      animation: none;
    }
  }
`;

const ChatHeader = styled(Modal.Header)`
  && {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    flex-shrink: 0;
    padding: 24px 56px 16px 24px;
    border-bottom: none;
    font-weight: inherit;
    background-color: ${({ theme }) => tone(theme, 'surface')};
  }
`;

const Title = styled.h2`
  margin: 0;
  ${type.xxl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const Sub = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

/** Sits on the header's 24px grid, centered on the title line. */
const ChatClose = styled(Modal.Close)`
  && {
    top: 19px;
    right: 14px;
  }
`;

const ChatBody = styled(Modal.Body)`
  && {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    height: auto;
    padding: 0;
    overflow: hidden;
    background: ${({ theme }) => tone(theme, 'chatBg')};
  }
`;

const Chat = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  padding: 16px 24px;
  overflow-y: auto;
`;

/** Brand / setup purple washes the chat from the bottom, up to about halfway. */
const ChatGlow = styled.div`
  position: absolute;
  left: -12%;
  right: -12%;
  bottom: -14%;
  z-index: 0;
  height: 76%;
  pointer-events: none;
  background: radial-gradient(
    ellipse 76% 100% at 50% 100%,
    color-mix(in srgb, ${({ $accent }) => $accent} 64%, transparent) 0%,
    color-mix(in srgb, ${({ $accent }) => $accent} 38%, transparent) 36%,
    color-mix(in srgb, ${({ $accent }) => $accent} 16%, transparent) 62%,
    transparent 90%
  );
  filter: blur(18px);

  ${({ $entrance }) =>
    $entrance &&
    css`
      transform-origin: 50% 100%;
      animation: ${glowBloom} 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`;

const Row = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  align-items: flex-start;
`;

const Avatar = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: ${({ $logo }) => ($logo ? '50%' : '8px')};
  background: ${({ theme, $logo, $accent }) =>
    $logo ? $accent || tone(theme, 'emphasis') : tone(theme, 'agentBg')};
  overflow: ${({ $logo }) => ($logo ? 'hidden' : 'visible')};

  img {
    width: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    height: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
  }

  ${({ $logo }) =>
    !$logo
      ? `
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${({ theme }) => tone(theme, 'onEmphasis')};
    transform: translateY(-50%);
  }

  &::before {
    left: 9px;
  }

  &::after {
    right: 9px;
  }
`
      : ''}
`;

const MsgCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

const Label = styled.span`
  ${type.sm}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const Bubble = styled.div`
  padding: 8px 12px;
  border-radius: 12px;
  background: ${({ theme }) => tone(theme, 'onEmphasis')};
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const Spacer = styled.div`
  position: relative;
  z-index: 1;
  flex: 1;
`;

const Suggestions = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`;

const Suggestion = styled(Button)`
  && {
    /* Medium/Default: 14/20 regular, in the system face. */
    font-family: ${({ theme }) => theme.fonts.system};
    ${type.md}
    font-style: normal;
    font-weight: ${({ theme }) => theme.fontWeights.regular};
    /* Medium tracking. The theme has no letter-spacing token; -0.011em is -0.154px at 14px. */
    letter-spacing: -0.011em;
    font-feature-settings: 'liga' off, 'clig' off;
    color: ${({ theme }) => tone(theme, 'titleFg')};
    background-color: ${({ theme }) => tone(theme, 'surface')};
    text-align: center;
    transform-origin: center;
    opacity: 0;
    animation: ${suggestIn} 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: ${({ $delay }) => `${$delay}ms`};

    &:hover,
    &:active,
    &:focus-visible {
      background-color: ${({ theme }) => tone(theme, 'surface')};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      opacity: 1;
      animation: none;
    }
  }
`;

const AskInput = styled(Input)`
  && {
    border-radius: ${({ theme }) => theme.borderRadii.full};
    /* Clear the pill curve. 12px padding sits under a 20px radius and clips the first word. */
    padding-inline: 20px;
  }
`;

const ChatFooter = styled(Modal.Footer)`
  && {
    justify-content: space-between;
    flex-shrink: 0;
    margin-top: 0;
    padding: 16px 24px;
    border-top: ${({ theme }) =>
      `${theme.borders.sm} ${tone(theme, 'border')}`};
  }
`;

/** Pinned under the thread so focusing the field does not scroll the greeting away. */
const ComposerDock = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  flex-shrink: 0;
  padding: 0 24px 16px;
`;

const Composer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ComposerField = styled.div`
  flex: 1;
  min-width: 0;
`;

/**
 * Centered “Ask your AI agent” modal — brand logo lives in the chat content,
 * Zendesk chrome stays black. Matches Launchpad AskAgentModal pattern.
 */
export function AgentChatDock({ profile, onClose, onDone, entrance = false }) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const questions = profile?.suggestedQuestions || [];
  const agentLabel = profile?.agentName || 'AI agent';
  const greeting =
    profile?.agentGreeting || 'Hi there. Got a question? I\u2019m here to help.';
  const brandTheme = profile?.brandTheme;
  const showBrandLogo = Boolean(brandTheme?.useAssets && brandTheme?.logo);
  const brandLogo = brandTheme?.logo;
  const logoScale = brandTheme?.logoScale ?? 1;
  const brandAccent = brandTheme?.accent;
  const glowAccent = brandAccent || DEFAULT_AGENT_ACCENT;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const focusInput = () => inputRef.current?.focus({ preventScroll: true });
    focusInput();
    const focusFrame = window.requestAnimationFrame(focusInput);
    // The dialog claims focus as it finishes opening. Put the cursor back in the field.
    const focusTimer = window.setTimeout(focusInput, prefersReduced ? 40 : 360);
    const suggestTimer = window.setTimeout(() => setShowSuggestions(true), SUGGEST_AT_MS);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.clearTimeout(focusTimer);
      window.clearTimeout(suggestTimer);
    };
  }, []);

  return (
    <ChatModal
      isCentered
      isAnimated={!entrance}
      $entrance={entrance}
      $accent={glowAccent}
      focusOnMount={false}
      onClose={onClose}
      aria-labelledby="v12-agent-modal-title"
      backdropProps={{
        style: {
          backgroundColor: 'rgba(23, 26, 28, 0.45)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        },
      }}
    >
      <ChatHeader>
        <Title id="v12-agent-modal-title">
          {profile?.brand ? `${profile.brand} AI agent` : 'Ask your AI agent questions'}
        </Title>
        <Sub>Ask your AI agent a customer question.</Sub>
      </ChatHeader>
      <ChatBody>
        <ChatGlow $accent={glowAccent} $entrance={entrance} aria-hidden="true" />
        <Chat>
          <Row>
            <Avatar
              $logo={showBrandLogo}
              $accent={brandAccent}
              $logoScale={logoScale}
              aria-hidden="true"
            >
              {showBrandLogo ? <img src={brandLogo} alt="" /> : null}
            </Avatar>
            <MsgCol>
              <Label>{agentLabel}</Label>
              <Bubble>{greeting}</Bubble>
            </MsgCol>
          </Row>

          <Spacer aria-hidden="true" />
        </Chat>
        <ComposerDock>
          {showSuggestions ? (
            <Suggestions>
              {questions.map((q, i) => (
                <Suggestion key={q} size="small" isBasic={false} $delay={i * 90}>
                  {q}
                </Suggestion>
              ))}
            </Suggestions>
          ) : null}
          <Composer>
            <ComposerField>
              <AskInput
                ref={inputRef}
                placeholder="Ask AI agent a question"
                aria-label="Ask AI agent a question"
              />
            </ComposerField>
            <Button isPrimary>Send</Button>
          </Composer>
        </ComposerDock>
      </ChatBody>
      <ChatFooter>
        <Modal.FooterItem>
          <Button isLink>Customize tone and voice</Button>
        </Modal.FooterItem>
        <Modal.FooterItem>
          <Button isPill onClick={onDone || onClose}>
            Done
          </Button>
        </Modal.FooterItem>
      </ChatFooter>
      <ChatClose aria-label="Close" />
    </ChatModal>
  );
}

export default AgentChatDock;
