import styled, { keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';

const palette = PALETTE;

const tokens = {
  titleFg: '#2f3941',
  emphasis: '#2f3130',
  primary: '#406cc4',
  cardBorder: '#d8dcde',
  buttonBorder: '#999b97',
  blueBg: '#f3f6fb',
  agentBubbleFg: '#16140c',
  agentAvatarBg: '#16140c',
  agentLabelFg: 'rgba(0, 0, 0, 0.65)',
  inputFocusBorder: '#1f73b7',
  inputPlaceholderFg: '#68737d',
  questionBorder: '#c2c8cc',
};

const DEFAULT_TEST = {
  title: 'See it handle a return',
  subtitle: 'Try asking it about a return, a refund, or an exchange.',
  questions: ['Where is my refund?', 'Why is my refund smaller than my order total?'],
};

const dialogPopIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const bubbleIn = keyframes`
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const questionIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Dialog = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 544px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${tokens.blueBg};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${dialogPopIn} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 24px;
  background: transparent;
  color: ${palette.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${tokens.blueBg};
  border-bottom: 1px solid ${tokens.cardBorder};
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${tokens.titleFg};
`;

const Subtext = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const ChatArea = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  min-height: 380px;
  padding: 32px;
  overflow-y: auto;
`;

const AgentMessageRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${bubbleIn} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const AgentAvatar = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${tokens.agentAvatarBg};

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
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`;

const AgentMessageContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const AgentLabel = styled.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${tokens.agentLabelFg};
`;

const AgentBubble = styled.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${palette.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.agentBubbleFg};
`;

const SuggestionColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`;

const SuggestionPill = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${tokens.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${tokens.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  animation: ${questionIn} 0.36s ease-out both;
  animation-delay: ${({ $index }) => 320 + $index * 90}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ChatInputRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ChatInputField = styled.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${tokens.inputFocusBorder};
  border-radius: 30px;
  background: ${palette.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.inputPlaceholderFg};
`;

const SendButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${tokens.emphasis};
  color: ${palette.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${tokens.blueBg};
`;

const FooterRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const DoneLink = styled.button`
  border: none;
  background: transparent;
  color: ${tokens.primary};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const GhostButton = styled.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${tokens.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;

const OutlineButton = styled.button`
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${tokens.buttonBorder};
  border-radius: 99px;
  background: ${palette.white};
  color: ${tokens.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;

export function RetailTestAgentModal({
  test = DEFAULT_TEST,
  onClose,
  onDoneForNow,
  onBackToWorkflow,
  onBuildNextWorkflow,
}) {
  return (
    <Dialog
      role="dialog"
      aria-labelledby="retail-test-agent-title"
      onMouseDown={(event) => event.stopPropagation()}
    >
      <CloseButton type="button" onClick={onClose} aria-label="Close">
        <XIcon />
      </CloseButton>

      <Header>
        <Title id="retail-test-agent-title">{test.title}</Title>
        <Subtext>{test.subtitle}</Subtext>
      </Header>

      <ChatArea>
        <AgentMessageRow>
          <AgentAvatar aria-hidden="true" />
          <AgentMessageContent>
            <AgentLabel>AI agent</AgentLabel>
            <AgentBubble>Hi there. Got a question? I&rsquo;m here to help.</AgentBubble>
          </AgentMessageContent>
        </AgentMessageRow>

        <SuggestionColumn>
          {test.questions.map((question, index) => (
            <SuggestionPill key={question} type="button" $index={index}>
              {question}
            </SuggestionPill>
          ))}
        </SuggestionColumn>

        <ChatInputRow>
          <ChatInputField>Ask AI agent a question</ChatInputField>
          <SendButton type="button">Send</SendButton>
        </ChatInputRow>
      </ChatArea>

      <Footer>
        <DoneLink type="button" onClick={onDoneForNow || onClose}>
          I’m done for now
        </DoneLink>
        <FooterRight>
          <GhostButton type="button" onClick={onBackToWorkflow}>
            Back
          </GhostButton>
          <OutlineButton type="button" onClick={onBuildNextWorkflow}>
            Add more retail skills
          </OutlineButton>
        </FooterRight>
      </Footer>
    </Dialog>
  );
}

export default RetailTestAgentModal;
