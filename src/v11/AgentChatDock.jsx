import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';
import joesLogo from '../assets/joes-coffee-logo.png';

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

/** Expand from the bottom-right floater so the dock feels like it opens from the launcher. */
const dockIn = keyframes`
  from {
    opacity: 0;
    transform: translate(12px, 28px) scale(0.28);
  }
  to {
    opacity: 1;
    transform: translate(0, 0) scale(1);
  }
`;

const Scrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(23, 26, 28, 0.28);
  animation: ${scrimIn} 0.22s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dock = styled.div`
  position: fixed;
  z-index: 1101;
  right: 24px;
  bottom: 24px;
  display: flex;
  flex-direction: column;
  width: min(480px, calc(100vw - 32px));
  max-height: min(720px, calc(100dvh - 48px));
  background: ${flora.surface};
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(10, 13, 14, 0.22);
  overflow: hidden;
  transform-origin: bottom right;
  animation: ${dockIn} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 520px) {
    right: 16px;
    left: 16px;
    bottom: max(16px, env(safe-area-inset-bottom));
    width: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Header = styled.div`
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px 48px 16px 20px;
  border-bottom: 1px solid ${flora.border};
`;

const HeaderLogo = styled.span`
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: #4a2f24;
  box-shadow: 0 0 0 1px rgba(74, 47, 36, 0.12);

  img {
    width: 158%;
    height: 158%;
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
    margin: -29%;
  }
`;

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding-top: 1px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  color: ${flora.titleFg};
`;

const Sub = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${flora.bodyFg};
`;

const Close = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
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
  min-height: 360px;
  padding: 20px;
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
  background: ${({ $logo }) => ($logo ? '#4a2f24' : flora.agentBg)};
  overflow: ${({ $logo }) => ($logo ? 'hidden' : 'visible')};

  img {
    width: 158%;
    height: 158%;
    max-width: none;
    object-fit: cover;
    object-position: center;
    display: block;
    margin: -29%;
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

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }
`;

const Composer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const InputFake = styled.div`
  flex: 1;
  min-width: 0;
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  border: 2px solid ${flora.link};
  border-radius: 30px;
  background: ${palette.white};
  color: ${flora.bodyFg};
  font-size: 14px;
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
  padding: 12px 16px;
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

export function AgentChatDock({ profile, onClose, onDone }) {
  const [showComposer, setShowComposer] = useState(false);
  const questions = profile?.suggestedQuestions || [];
  const agentLabel = profile?.agentName || 'AI agent';
  const greeting =
    profile?.agentGreeting || 'Hi there. Got a question? I\u2019m here to help.';
  const host = profile?.host || 'your website';
  const showBrandLogo = Boolean(profile?.brandTheme?.useAssets);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setShowComposer(true);
      return undefined;
    }
    const t = window.setTimeout(() => setShowComposer(true), 700);
    return () => window.clearTimeout(t);
  }, []);

  return createPortal(
    <>
      <Scrim onClick={onClose} aria-hidden="true" />
      <Dock role="dialog" aria-labelledby="v11-agent-dock-title">
        <Header>
          {showBrandLogo ? (
            <HeaderLogo aria-hidden="true">
              <img src={joesLogo} alt="" />
            </HeaderLogo>
          ) : null}
          <HeaderText>
            <Title id="v11-agent-dock-title">
              {profile?.dockTitle || `${profile?.brand || "Joe's Coffee"} support`}
            </Title>
            <Sub>
              We set things up from {host}. Ask your AI agent a question!
            </Sub>
          </HeaderText>
          <Close type="button" aria-label="Close" onClick={onClose}>
            <XIcon />
          </Close>
        </Header>

        <Chat>
          <Row>
            <Avatar $logo={showBrandLogo} aria-hidden="true">
              {showBrandLogo ? <img src={joesLogo} alt="" /> : null}
            </Avatar>
            <MsgCol>
              <Label>{agentLabel}</Label>
              <Bubble>{greeting}</Bubble>
            </MsgCol>
          </Row>

          <Spacer aria-hidden="true" />

          {showComposer ? (
            <>
              <Suggestions>
                {questions.map((q) => (
                  <Suggestion key={q} type="button">
                    {q}
                  </Suggestion>
                ))}
              </Suggestions>
              <Composer>
                <InputFake>Ask AI agent a question</InputFake>
                <Send type="button">Send</Send>
              </Composer>
            </>
          ) : null}
        </Chat>

        <Footer>
          <LinkBtn type="button">Customize tone and voice</LinkBtn>
          <OutlineBtn type="button" onClick={onDone || onClose}>
            I&rsquo;m done for now
          </OutlineBtn>
        </Footer>
      </Dock>
    </>,
    document.body,
  );
}

export default AgentChatDock;
