import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';

const palette = PALETTE;

const flora = {
  titleFg: '#2f3941',
  bodyFg: '#5c6970',
  emphasis: '#2f3130',
  border: '#d8dcde',
  link: '#1f73b7',
  agentBg: '#16140c',
  surface: '#ffffff',
  chatBg: '#f3f6fb',
};

const scrimIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

/** Centered Ask-agent style reveal (not bottom-right Admin Copilot dock). */
const modalIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.92);
  }
  60% {
    opacity: 1;
    transform: translateY(-4px) scale(1.01);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const suggestIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const Scrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  background: rgba(23, 26, 28, 0.4);
  animation: ${scrimIn} 0.28s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dialog = styled.div`
  position: relative;
  z-index: 1101;
  display: flex;
  flex-direction: column;
  width: min(544px, 100%);
  max-height: min(720px, calc(100dvh - 48px));
  background: ${flora.surface};
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(10, 13, 14, 0.22);
  overflow: hidden;
  animation: ${modalIn} 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Header = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 28px 48px 16px 28px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${flora.titleFg};
`;

const Sub = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${flora.bodyFg};
`;

const Close = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${flora.bodyFg};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const Chat = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-height: 320px;
  padding: 20px 28px;
  background: ${flora.chatBg};
  overflow-y: auto;
`;

const Row = styled.div`
  display: flex;
  gap: 10px;
  align-items: flex-start;
`;

const Avatar = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: ${({ $logo }) => ($logo ? '50%' : '10px')};
  background: ${({ $logo, $accent }) => ($logo ? $accent || '#2f3130' : flora.agentBg)};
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
    background: ${palette.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 11px;
  }

  &::after {
    right: 11px;
  }
`
      : ''}
`;

const MsgCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const Label = styled.span`
  font-size: 11px;
  line-height: 14px;
  color: rgba(0, 0, 0, 0.55);
`;

const Bubble = styled.div`
  padding: 10px 12px;
  border-radius: 16px;
  background: ${palette.white};
  font-size: 14px;
  line-height: 20px;
  color: ${flora.titleFg};
`;

const Spacer = styled.div`
  flex: 1;
`;

const Suggestions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`;

const Suggestion = styled.button`
  max-width: 100%;
  padding: 6px 14px;
  border: 1px solid #c2c8cc;
  border-radius: 99px;
  background: transparent;
  color: ${flora.titleFg};
  font-family: inherit;
  font-size: 13px;
  font-style: italic;
  line-height: 18px;
  cursor: pointer;
  text-align: right;
  opacity: 0;
  animation: ${suggestIn} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: ${({ $delay }) => `${$delay}ms`};

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

const Composer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  height: 44px;
  padding: 0 14px;
  border: 2px solid ${flora.link};
  border-radius: 30px;
  background: ${palette.white};
  color: ${flora.titleFg};
  font-family: inherit;
  font-size: 14px;
  outline: none;

  &::placeholder {
    color: ${flora.bodyFg};
  }
`;

const Send = styled.button`
  flex-shrink: 0;
  height: 44px;
  padding: 0 18px;
  border: none;
  border-radius: 99px;
  background: ${flora.emphasis};
  color: ${palette.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    opacity: 0.92;
  }
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 28px;
  border-top: 1px solid ${flora.border};
  background: ${flora.surface};
`;

const LinkBtn = styled.button`
  border: none;
  background: transparent;
  color: ${flora.link};
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;

  &:hover {
    text-decoration: underline;
  }
`;

const OutlineBtn = styled.button`
  height: 36px;
  padding: 0 14px;
  border: 1px solid ${flora.emphasis};
  border-radius: 99px;
  background: ${palette.white};
  color: ${flora.emphasis};
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;

/**
 * Centered “Ask your AI agent” modal — brand logo lives in the chat content,
 * Zendesk chrome stays black. Matches Launchpad AskAgentModal pattern.
 */
export function AgentChatDock({ profile, onClose, onDone }) {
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

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const focusTimer = window.setTimeout(
      () => inputRef.current?.focus(),
      prefersReduced ? 40 : 420,
    );
    const suggestTimer = window.setTimeout(
      () => setShowSuggestions(true),
      prefersReduced ? 80 : 2200,
    );

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(suggestTimer);
    };
  }, []);

  return createPortal(
    <Scrim onClick={onClose} aria-hidden="true">
      <Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="v11-agent-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <Header>
          <Title id="v11-agent-modal-title">Ask your AI agent questions</Title>
          <Sub>The more knowledge, the more it can answer.</Sub>
          <Close type="button" aria-label="Close" onClick={onClose}>
            <XIcon />
          </Close>
        </Header>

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

          {showSuggestions ? (
            <Suggestions>
              {questions.map((q, i) => (
                <Suggestion key={q} type="button" $delay={i * 160}>
                  {q}
                </Suggestion>
              ))}
            </Suggestions>
          ) : null}

          <Composer>
            <Input
              ref={inputRef}
              type="text"
              placeholder="Ask AI agent a question"
              aria-label="Ask AI agent a question"
            />
            <Send type="button">Send</Send>
          </Composer>
        </Chat>

        <Footer>
          <LinkBtn type="button">Customize tone and voice</LinkBtn>
          <OutlineBtn type="button" onClick={onDone || onClose}>
            I&rsquo;m done for now
          </OutlineBtn>
        </Footer>
      </Dialog>
    </Scrim>,
    document.body,
  );
}

export default AgentChatDock;
