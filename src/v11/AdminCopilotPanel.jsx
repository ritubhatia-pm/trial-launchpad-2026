import { useState } from 'react';
import styled from 'styled-components';
import { IconButton } from '@zendesk-ui/react-components';
import DuplicateIcon from '@zendeskgarden/svg-icons/src/16/duplicate-stroke.svg?react';
import NewWindowIcon from '@zendeskgarden/svg-icons/src/16/new-window-stroke.svg?react';
import MaximizeIcon from '@zendeskgarden/svg-icons/src/16/maximize-stroke.svg?react';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';
import ArrowLeftIcon from '@zendeskgarden/svg-icons/src/16/arrow-left-stroke.svg?react';
import { tone, type } from './flora';
import { getTrialGoal } from './trialGoals';

const STARTERS = ['Help me get started', 'What can you do?', 'Show me examples'];

/** Docked beside the main content card, like Admin Center's copilot. */
const Panel = styled.aside`
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 360px;
  margin: 4px 0 0 8px;
  border-radius: 8px 0 0 0;
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  overflow: hidden;

  @media (max-width: 1100px) {
    display: none;
  }
`;

/** The same soft purple wash production uses behind the composer. */
const Glow = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 45%;
  pointer-events: none;
  background: radial-gradient(
    ellipse 90% 70% at 70% 100%,
    color-mix(in srgb, ${({ theme }) => tone(theme, 'setup')} 14%, transparent) 0%,
    transparent 70%
  );
`;

const Head = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const HeadGroup = styled.div`
  display: flex;
  gap: 2px;
`;

const Body = styled.div`
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: ${({ $thread }) => ($thread ? 'flex-start' : 'center')};
  gap: 8px;
  min-height: 0;
  padding: 0 24px 16px;
  overflow-y: auto;
`;

const Assistant = styled.div`
  align-self: flex-start;
  max-width: 92%;
  margin: 0;
  padding: 8px 12px;
  border-radius: 4px 16px 16px 16px;
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: inset 0 0 0 1px ${({ theme }) => tone(theme, 'border')};
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const StepList = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
`;

const Spark = styled.svg`
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
`;

const Hello = styled.h2`
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 28px;
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  letter-spacing: -0.45px;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const Starter = styled.button`
  align-self: flex-start;
  margin: 0;
  padding: 8px 12px;
  border: 0;
  border-radius: ${({ theme }) => theme.borderRadii.full};
  background: ${({ theme }) => tone(theme, 'recessed')};
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => tone(theme, 'canvas')};
    box-shadow: inset 0 0 0 1px ${({ theme }) => tone(theme, 'border')};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => tone(theme, 'link')};
    outline-offset: 2px;
  }
`;

const Sent = styled.p`
  align-self: flex-end;
  max-width: 85%;
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 16px 16px 4px 16px;
  background: ${({ theme }) => tone(theme, 'recessed')};
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const Foot = styled.div`
  position: relative;
  z-index: 1;
  padding: 16px 16px 20px;
`;

const Powered = styled.p`
  margin: 0 0 16px;
  ${type.sm}
  text-align: center;
  color: ${({ theme }) => tone(theme, 'bodyFg')};

  strong {
    display: block;
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    color: ${({ theme }) => tone(theme, 'titleFg')};
  }
`;

const Composer = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 16px;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: ${({ theme }) => theme.borderRadii.full};
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.06);

  &:focus-within {
    border-color: ${({ theme }) => tone(theme, 'link')};
  }
`;

const Field = styled.input`
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  ${type.md}
  font-family: inherit;
  color: ${({ theme }) => tone(theme, 'titleFg')};

  &::placeholder {
    color: ${({ theme }) => tone(theme, 'bodyFg')};
  }
`;

const Send = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${({ theme, disabled }) =>
    disabled ? tone(theme, 'border') : tone(theme, 'emphasis')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};

  svg {
    width: 16px;
    height: 16px;
    transform: rotate(180deg);
  }
`;

function CopilotSparkle() {
  return (
    <Spark viewBox="0 0 16 16" aria-hidden="true">
      <defs>
        <linearGradient id="v11-copilot-spark" x1="-1.7" y1="6.5" x2="16" y2="6.2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DAC9FF" />
          <stop offset="0.42" stopColor="#A33FE1" />
          <stop offset="1" stopColor="#6743E1" />
        </linearGradient>
      </defs>
      <path
        fill="url(#v11-copilot-spark)"
        d="M1 7.513a1 1 0 0 1 .69-.953l2.583-.844a3.95 3.95 0 0 0 2.465-2.457l.808-2.56A1 1 0 0 1 9.452.695l.832 2.598a3.906 3.906 0 0 0 2.448 2.453l2.569.811a1 1 0 0 1 .004 1.906l-2.572.823a3.896 3.896 0 0 0-2.449 2.454l-.82 2.565a1 1 0 0 1-1.9.014l-.866-2.567A3.971 3.971 0 0 0 4.24 9.284l-2.547-.821A1 1 0 0 1 1 7.513Z"
      />
    </Spark>
  );
}

export function AdminCopilotPanel({ prompt, goalId, onClose }) {
  const goal = getTrialGoal(goalId);
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState([]);
  const [pickedStep, setPickedStep] = useState(null);
  const messages = prompt ? [prompt, ...sent] : sent;

  const submit = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setSent((prev) => [...prev, text]);
    setDraft('');
  };

  const pickStep = (step) => {
    setPickedStep(step);
    setSent((prev) => (prev[prev.length - 1] === step ? prev : [...prev, step]));
  };

  return (
    <Panel aria-label="Admin copilot">
      <Glow aria-hidden="true" />
      <Head>
        <IconButton size="small" aria-label="New conversation">
          <DuplicateIcon />
        </IconButton>
        <HeadGroup>
          <IconButton size="small" aria-label="Open in new window">
            <NewWindowIcon />
          </IconButton>
          <IconButton size="small" aria-label="Expand">
            <MaximizeIcon />
          </IconButton>
          <IconButton size="small" aria-label="Close admin copilot" onClick={onClose}>
            <XIcon />
          </IconButton>
        </HeadGroup>
      </Head>

      <Body $thread={Boolean(goal)}>
        {goal ? (
          <>
            <Assistant>
              <strong>{goal.readyTitle}</strong>
              <br />
              {goal.readyBody}
            </Assistant>
            <Assistant>
              Because you chose {goal.label.toLowerCase()}, these are the next steps,
              in that order. Pick one and I&rsquo;ll stay with you on it.
            </Assistant>
            <StepList>
              {goal.steps.map((step, index) => (
                <li key={step}>
                  <Starter
                    type="button"
                    onClick={() => pickStep(step)}
                    aria-pressed={pickedStep === step}
                  >
                    {index + 1}. {step}
                  </Starter>
                </li>
              ))}
            </StepList>
            {pickedStep ? (
              <Assistant>
                Let&rsquo;s start there. {pickedStep} It&rsquo;s first in line because it
                supports {goal.label.toLowerCase()}.
              </Assistant>
            ) : null}
          </>
        ) : (
          <>
            <CopilotSparkle />
            <Hello>How can I help?</Hello>
            {STARTERS.map((starter) => (
              <Starter key={starter} type="button" onClick={() => setSent((prev) => [...prev, starter])}>
                {starter}
              </Starter>
            ))}
          </>
        )}
        {messages.map((text, i) => (
          <Sent key={`${text}-${i}`}>{text}</Sent>
        ))}
      </Body>

      <Foot>
        <Powered>
          <strong>Powered by AI</strong>
          AI content can be inaccurate or misleading.
          <br />
          Review it carefully.
        </Powered>
        <Composer onSubmit={submit}>
          <Field
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask admin copilot"
            aria-label="Ask admin copilot"
          />
          <Send type="submit" disabled={!draft.trim()} aria-label="Send">
            <ArrowLeftIcon />
          </Send>
        </Composer>
      </Foot>
    </Panel>
  );
}
