import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { MD, SM } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import NewWindowStrokeIcon from '@zendeskgarden/svg-icons/src/16/new-window-stroke.svg?react';
import SparkleFillIcon from '@zendeskgarden/svg-icons/src/16/sparkle-fill.svg?react';
import BotSparkleFillIcon from '@zendeskgarden/svg-icons/src/16/bot-sparkle-fill.svg?react';
import BookOpenFillIcon from '@zendeskgarden/svg-icons/src/16/book-open-fill.svg?react';
import EmailFillIcon from '@zendeskgarden/svg-icons/src/16/email-fill.svg?react';
import UserGroupFillIcon from '@zendeskgarden/svg-icons/src/16/user-group-fill.svg?react';
import CheckCircleFillIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import CircleFullStrokeIcon from '@zendeskgarden/svg-icons/src/16/circle-full-stroke.svg?react';
import CopyStrokeIcon from '@zendeskgarden/svg-icons/src/16/copy-stroke.svg?react';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import {
  ReviewArticlesModal,
  AddKnowledgeModal,
  AskAgentModal,
  ConnectExternalEmailModal,
  InviteTeamModal,
  CompletionModal,
  RecommendationModal,
} from '../components/ReviewModals';
import { PostTrialLaunchpadScreen } from '../components/LaunchpadMainContent';
import { BUBBLES_KNOWLEDGE_SRC } from '../components/FeatureVisualSlot';
import launchpadIllustration from '../assets/v2-launchpad-illustration.png';

const palette = PALETTE;

const flora = {
  defaultFg: '#2f3941',
  descFg: '#68737d',
  eyebrowFg: '#646864',
  cardBorder: '#eae9e8',
  emphasis: '#2f3130',
  successFg: '#4b7d04',
  blue600: '#698cd3',
  blue100: '#f3f6fb',
  green600: '#4b7d04',
  green100: '#f0f3e3',
  closedBg: '#fdfdfd',
};

const doneRowBg =
  'linear-gradient(172.5deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(175, 214, 133, 0.2) 92.027%)';

const openRowBg =
  'linear-gradient(to right, #f4f5fc 0%, rgba(244, 245, 252, 0.65) 45%, rgba(244, 245, 252, 0.35) 72%, rgba(255, 255, 255, 0.92) 90%, #ffffff 100%)';

const openDoneRowBg =
  'linear-gradient(to right, rgba(240, 243, 227, 0.55) 0%, rgba(240, 243, 227, 0.28) 45%, rgba(255, 255, 255, 0.92) 82%, #ffffff 100%)';

const SECTION_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
const ACCORDION_MS = 420;
const MARK_DONE_ADVANCE_MS = 1000;
const OPEN_ROW_HEIGHT = 320;
const VISUAL_PANEL_WIDTH = 507;
const LEFT_ACCENT_WIDTH = 6;

const actionsReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const contentReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const MainPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px;
    gap: 32px;
  }
`;

const PageHeaderBlock = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const HeaderMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;
`;

const BreadcrumbNav = styled.nav`
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${flora.descFg};
`;

const PageTitle = styled.h1`
  margin: 0;
  max-width: 560px;
  font-size: 26px;
  line-height: 32px;
  font-weight: 400;
  letter-spacing: 0.3536px;
  color: ${flora.defaultFg};
`;

const ProgressBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
  padding-top: 2px;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`;

const ProgressTrack = styled.div`
  width: 300px;
  max-width: 100%;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${flora.successFg};
  border-radius: 6px;
  transition: width 0.4s ${SECTION_EASING};
`;

const ProgressLabel = styled(SM)`
  && {
    margin: 0;
    color: ${flora.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`;

const TasksSection = styled.section`
  width: 100%;
`;

const GroupedCard = styled.div`
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  background: ${palette.white};
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);
`;

const AccordionRow = styled.div`
  position: relative;
  border-bottom: 1px solid ${flora.cardBorder};
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};

  &:last-child {
    border-bottom: none;
  }
`;

const ClosedHeaderWrap = styled.div`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? '0fr' : '1fr')};
  transition: grid-template-rows ${ACCORDION_MS}ms ${SECTION_EASING};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ClosedHeaderInner = styled.div`
  overflow: hidden;
  min-height: 0;
`;

const ClosedRow = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 20px;
  border: none;
  background: ${({ $done }) => ($done ? 'transparent' : flora.closedBg)};
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  opacity: ${({ $open }) => ($open ? 0 : 1)};
  transition: opacity ${ACCORDION_MS}ms ${SECTION_EASING};

  ${({ $done }) =>
    $done &&
    css`
      background-image: ${doneRowBg};
    `}

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    opacity: 1;
  }
`;

const ExpandPanel = styled.div`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? '1fr' : '0fr')};
  transition: grid-template-rows ${ACCORDION_MS}ms ${SECTION_EASING};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ExpandInner = styled.div`
  overflow: hidden;
  min-height: 0;
`;

const RowHeaderText = styled.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const RowControls = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ $done }) => ($done ? '2px' : '8px')};
  flex-shrink: 0;
`;

const ChevronControl = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  border-radius: 99px;
  color: ${palette.grey[600]};

  svg {
    width: 16px;
    height: 16px;
    transition: transform ${ACCORDION_MS}ms ${SECTION_EASING};
    transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
  }
`;

const DoneIndicator = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    color: ${flora.successFg};
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`;

const OpenRowShell = styled.div`
  position: relative;
  display: flex;
  align-items: stretch;
  height: ${OPEN_ROW_HEIGHT}px;
  max-height: ${OPEN_ROW_HEIGHT}px;
  background: ${({ $done }) => ($done ? openDoneRowBg : openRowBg)};
  overflow: hidden;
  transition: background ${ACCORDION_MS}ms ${SECTION_EASING};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const LeftAccent = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: ${LEFT_ACCENT_WIDTH}px;
  background: ${({ $done }) => ($done ? flora.green600 : flora.blue600)};
  z-index: 1;
  transform-origin: left center;
  transform: scaleY(${({ $open }) => ($open ? 1 : 0)});
  transition:
    transform ${ACCORDION_MS}ms ${SECTION_EASING},
    background ${ACCORDION_MS}ms ${SECTION_EASING};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: scaleY(1);
  }
`;

const OpenContent = styled.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: ${OPEN_ROW_HEIGHT}px;
  padding: 20px 20px 20px 40px;
  box-sizing: border-box;
`;

const OpenContentInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  animation: ${contentReveal} ${ACCORDION_MS}ms ${SECTION_EASING} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const OpenTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.45px;
  color: ${flora.defaultFg};
`;

const OpenActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  animation: ${actionsReveal} ${ACCORDION_MS}ms ${SECTION_EASING} 80ms both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const VisualPanel = styled.div`
  flex: 0 0 ${VISUAL_PANEL_WIDTH}px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 100%;
  max-height: 100%;
  align-self: stretch;
  padding: 34px 7px;
  background: ${({ $done }) => ($done ? flora.green100 : 'transparent')};
  box-sizing: border-box;
  overflow: hidden;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transition:
    opacity ${ACCORDION_MS}ms ${SECTION_EASING},
    background ${ACCORDION_MS}ms ${SECTION_EASING};

  img {
    display: block;
    max-height: 100%;
    max-width: ${({ $knowledgeVisual }) => ($knowledgeVisual ? '200px' : '100%')};
    width: auto;
    height: auto;
    object-fit: contain;
    transition: transform ${ACCORDION_MS}ms ${SECTION_EASING};
    transform: scale(${({ $open }) => ($open ? 1 : 0.96)});
  }

  @media (max-width: 1024px) {
    flex: 0 0 42%;
    padding: 24px 12px;
  }

  @media (max-width: 768px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    img {
      transition: none;
      transform: none;
    }
  }
`;

const FloatingControls = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transform: translateY(${({ $open }) => ($open ? '0' : '-4px')});
  transition:
    opacity ${ACCORDION_MS}ms ${SECTION_EASING},
    transform ${ACCORDION_MS}ms ${SECTION_EASING};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;
  }
`;

const FrostedControlGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.48);
`;

const MarkDoneControl = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 8px 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${flora.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    color: ${palette.grey[600]};
  }
`;

const ChevronButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${palette.grey[600]};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
    transform: rotate(180deg);
  }
`;

const PillButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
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

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
`;

const PrimaryButton = styled(PillButton)`
  background: ${flora.emphasis};
  color: ${palette.white};
`;

const BasicButton = styled(PillButton)`
  background: transparent;
  color: ${flora.emphasis};
`;

const PurpleButton = styled(PillButton)`
  background: rgba(141, 89, 177, 0.96);
  color: ${palette.white};
`;

const ShareEmailButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${palette.white};
  cursor: pointer;
  font-family: inherit;
`;

const ShareEmailText = styled.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`;

const ShareEmailLabel = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: ${flora.emphasis};
`;

const ShareEmailSublabel = styled.span`
  font-size: 12px;
  line-height: 16px;
  color: ${flora.eyebrowFg};
`;

const AI_AGENT_ANIMATION_SRC = `${import.meta.env.BASE_URL}animation.gif`;

const taskVisuals = {
  'ai-agent': AI_AGENT_ANIMATION_SRC,
  knowledge: BUBBLES_KNOWLEDGE_SRC,
  default: launchpadIllustration,
};

const tasks = [
  {
    id: 'ai-agent',
    title: 'Let AI take the easy ones',
    description: 'Ask your AI agent a few questions and see how it handles them.',
    actions: [{ label: 'Ask AI agent questions', icon: BotSparkleFillIcon, variant: 'primary' }],
  },
  {
    id: 'knowledge',
    title: 'Keep answers consistent',
    description:
      'Build your knowledge base so AI, your team, and customers all pull from one source.',
    actions: [
      { label: 'Review knowledge', icon: BookOpenFillIcon, variant: 'primary' },
      { label: 'Add knowledge', variant: 'basic' },
    ],
  },
  {
    id: 'copilot',
    title: 'Give everyone a copilot',
    description: 'Copilot guides agents through tickets and helps admins optimize.',
    actions: [
      { label: 'Chat with Admin copilot', icon: SparkleFillIcon, variant: 'purple' },
      {
        label: 'See Agent copilot on a ticket',
        iconEnd: NewWindowStrokeIcon,
        variant: 'basic',
      },
    ],
  },
  {
    id: 'ticket',
    title: 'Try a real ticket',
    description: 'Bring in a customer email and see how it works in Zendesk.',
    actions: [
      { label: 'Connect external email', icon: EmailFillIcon, variant: 'primary' },
      {
        label: 'Share support email',
        sublabel: 'support@joescoffee.zendesk.com',
        variant: 'share-email',
      },
    ],
  },
  {
    id: 'team',
    title: 'Bring in your team',
    description: 'Your team is in and trying it out.',
    actions: [{ label: 'Invite team', icon: UserGroupFillIcon, variant: 'primary' }],
  },
];

const TOTAL_TASKS = tasks.length;

function renderAction(action) {
  if (action.variant === 'purple') {
    const Icon = action.icon;
    return (
      <PurpleButton key={action.label} type="button" onClick={action.onClick}>
        {Icon && <Icon aria-hidden="true" />}
        {action.label}
      </PurpleButton>
    );
  }

  if (action.variant === 'share-email') {
    return (
      <ShareEmailButton key={action.label} type="button" onClick={action.onClick}>
        <CopyStrokeIcon aria-hidden="true" />
        <ShareEmailText>
          <ShareEmailLabel>{action.label}</ShareEmailLabel>
          <ShareEmailSublabel>{action.sublabel}</ShareEmailSublabel>
        </ShareEmailText>
      </ShareEmailButton>
    );
  }

  const Btn = action.variant === 'primary' ? PrimaryButton : BasicButton;
  const StartIcon = action.icon;
  const EndIcon = action.iconEnd;

  return (
    <Btn key={action.label} type="button" onClick={action.onClick}>
      {StartIcon && <StartIcon aria-hidden="true" />}
      {action.label}
      {EndIcon && <EndIcon aria-hidden="true" />}
    </Btn>
  );
}

const V3AccordionItem = forwardRef(function V3AccordionItem(
  {
    task,
    open,
    done,
    hidden = false,
    actions,
    onToggle,
    onToggleDone,
  },
  ref,
) {
  const visual = taskVisuals[task.id] || taskVisuals.default;

  return (
    <AccordionRow ref={ref} data-task-id={task.id} $hidden={hidden}>
      <ClosedHeaderWrap $open={open}>
        <ClosedHeaderInner>
          <ClosedRow
            type="button"
            $open={open}
            $done={done}
            onClick={onToggle}
            aria-expanded={open}
            tabIndex={open ? -1 : 0}
          >
            <RowHeaderText>
              <MD isBold style={{ margin: 0, color: flora.defaultFg }}>
                {task.title}
              </MD>
              <SM style={{ margin: 0, color: flora.descFg }}>{task.description}</SM>
            </RowHeaderText>
            <RowControls $done={done}>
              {done && (
                <DoneIndicator
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleDone(event);
                  }}
                  aria-label="Mark as not done"
                >
                  <CheckCircleFillIcon aria-hidden="true" />
                </DoneIndicator>
              )}
              <ChevronControl $open={open} aria-hidden="true">
                <ChevronDownIcon />
              </ChevronControl>
            </RowControls>
          </ClosedRow>
        </ClosedHeaderInner>
      </ClosedHeaderWrap>

      <ExpandPanel $open={open} aria-hidden={!open}>
        <ExpandInner>
          <OpenRowShell $done={done}>
            <LeftAccent $open={open} $done={done} aria-hidden="true" />
            <OpenContent>
              {open && (
                <OpenContentInner key={task.id}>
                  <RowHeaderText>
                    <OpenTitle>{task.title}</OpenTitle>
                    <SM style={{ margin: 0, color: flora.descFg }}>{task.description}</SM>
                  </RowHeaderText>
                  {actions.length > 0 && (
                    <OpenActions>{actions.map((action) => renderAction(action))}</OpenActions>
                  )}
                </OpenContentInner>
              )}
            </OpenContent>
            <VisualPanel $open={open} $done={done} $knowledgeVisual={task.id === 'knowledge'}>
              <img src={visual} alt="" />
            </VisualPanel>
            <FloatingControls $open={open}>
              {!done && (
                <FrostedControlGroup>
                  <MarkDoneControl type="button" onClick={onToggleDone} aria-label="Mark as done">
                    <CircleFullStrokeIcon aria-hidden="true" />
                    Mark as done
                  </MarkDoneControl>
                </FrostedControlGroup>
              )}
              {done && (
                <FrostedControlGroup>
                  <DoneIndicator type="button" onClick={onToggleDone} aria-label="Mark as not done">
                    <CheckCircleFillIcon aria-hidden="true" />
                  </DoneIndicator>
                </FrostedControlGroup>
              )}
              <FrostedControlGroup>
                <ChevronButton type="button" onClick={onToggle} aria-label="Collapse">
                  <ChevronDownIcon aria-hidden="true" />
                </ChevronButton>
              </FrostedControlGroup>
            </FloatingControls>
          </OpenRowShell>
        </ExpandInner>
      </ExpandPanel>
    </AccordionRow>
  );
});

// Closed-done preview of task 1 — used by the welcome modal morph and FLIP flight.
export const V3_WELCOME_DONE_WIDTH = 1120;

export function V3FirstTaskDoneCard() {
  const task = tasks[0];

  return (
    <V3AccordionItem
      task={task}
      open={false}
      done
      actions={[]}
      onToggle={() => {}}
      onToggleDone={() => {}}
    />
  );
}

export function V3Launchpad({
  dropInKey = 0,
  topSectionReady = true,
  firstSlotRef,
  welcomeActive = false,
}) {
  const mountDropKeyRef = useRef(dropInKey);
  const showFirstTaskDone = dropInKey > mountDropKeyRef.current;
  const welcomePreview = welcomeActive && !showFirstTaskDone;

  const [selectedId, setSelectedId] = useState(tasks[0].id);
  const [completedMap, setCompletedMap] = useState({});
  const [activeModal, setActiveModal] = useState(null);
  const completedMapRef = useRef(completedMap);
  const advanceTimerRef = useRef(0);

  useEffect(() => {
    completedMapRef.current = completedMap;
  }, [completedMap]);

  useEffect(() => () => window.clearTimeout(advanceTimerRef.current), []);

  const isTaskDone = useCallback(
    (id) => {
      if (id === 'ai-agent') return showFirstTaskDone || !!completedMap['ai-agent'];
      return !!completedMap[id];
    },
    [showFirstTaskDone, completedMap],
  );

  useEffect(() => {
    if (!showFirstTaskDone || !topSectionReady) return;
    setCompletedMap((prev) => ({ ...prev, 'ai-agent': true }));
    setSelectedId('knowledge');
  }, [showFirstTaskDone, topSectionReady]);

  const toggle = (id) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  const handleMarkDone = (id, event) => {
    event.stopPropagation();

    if (completedMap[id]) {
      window.clearTimeout(advanceTimerRef.current);
      setCompletedMap((prev) => ({ ...prev, [id]: false }));
      return;
    }

    setCompletedMap((prev) => ({ ...prev, [id]: true }));

    window.clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = window.setTimeout(() => {
      const done = completedMapRef.current;
      const startIdx = tasks.findIndex((task) => task.id === id);
      const nextTasks = [...tasks.slice(startIdx + 1), ...tasks.slice(0, startIdx)];
      const next = nextTasks.find((task) => !done[task.id]);
      if (next) setSelectedId(next.id);
    }, MARK_DONE_ADVANCE_MS);
  };

  const completedCount = tasks.reduce((sum, task) => {
    if (task.id === 'ai-agent') {
      return sum + (showFirstTaskDone || completedMap['ai-agent'] ? 1 : 0);
    }
    return sum + (completedMap[task.id] ? 1 : 0);
  }, 0);
  const allDone = completedCount === TOTAL_TASKS;
  const [completionStage, setCompletionStage] = useState(null);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const completionShownRef = useRef(false);

  useEffect(() => {
    if (allDone && !completionShownRef.current) {
      completionShownRef.current = true;
      setCompletionStage('nice-work');
    }
  }, [allDone]);

  const getTaskActions = (task) =>
    task.actions.map((action) => {
      if (task.id === 'ai-agent' && action.label === 'Ask AI agent questions') {
        return { ...action, onClick: () => setActiveModal('ask-agent') };
      }
      if (task.id === 'knowledge' && action.label === 'Add knowledge') {
        return { ...action, onClick: () => setActiveModal('add') };
      }
      if (task.id === 'knowledge' && action.label === 'Review knowledge') {
        return { ...action, onClick: () => setActiveModal('articles') };
      }
      if (task.id === 'ticket' && action.label === 'Connect external email') {
        return { ...action, onClick: () => setActiveModal('connect-email') };
      }
      if (task.id === 'team' && action.label === 'Invite team') {
        return { ...action, onClick: () => setActiveModal('invite-team') };
      }
      return action;
    });

  const renderTask = (task) => {
    const isFirst = task.id === 'ai-agent';

    if (isFirst && welcomeActive && !showFirstTaskDone) {
      return (
        <V3AccordionItem
          key={task.id}
          task={task}
          open={!welcomePreview && selectedId === task.id}
          done={false}
          actions={!welcomePreview && selectedId === task.id ? getTaskActions(task) : []}
          onToggle={() => toggle(task.id)}
          onToggleDone={(event) => handleMarkDone(task.id, event)}
        />
      );
    }

    if (isFirst && showFirstTaskDone) {
      return (
        <V3AccordionItem
          key={task.id}
          ref={firstSlotRef}
          task={task}
          open={false}
          done
          hidden={!topSectionReady}
          actions={getTaskActions(task)}
          onToggle={() => toggle(task.id)}
          onToggleDone={(event) => handleMarkDone(task.id, event)}
        />
      );
    }

    const isOpen = !welcomePreview && selectedId === task.id;
    const isDone = isTaskDone(task.id);

    return (
      <V3AccordionItem
        key={task.id}
        task={task}
        open={isOpen}
        done={isDone}
        actions={isOpen ? getTaskActions(task) : []}
        onToggle={() => toggle(task.id)}
        onToggleDone={(event) => handleMarkDone(task.id, event)}
      />
    );
  };

  if (showSkeleton) {
    return <PostTrialLaunchpadScreen />;
  }

  return (
    <MainPanel aria-label="Launchpad">
      <PageHeaderBlock>
        <HeaderMain>
          <BreadcrumbNav aria-label="Breadcrumb">
            <span aria-current="page">Launchpad</span>
          </BreadcrumbNav>
          <PageTitle>Unlock the full potential of Zendesk</PageTitle>
        </HeaderMain>
        <ProgressBlock>
          <ProgressLabel>
            {completedCount} of {TOTAL_TASKS} completed
          </ProgressLabel>
          <ProgressTrack>
            <ProgressFill style={{ width: `${(completedCount / TOTAL_TASKS) * 100}%` }} />
          </ProgressTrack>
        </ProgressBlock>
      </PageHeaderBlock>

      <TasksSection>
        <GroupedCard>
          {tasks.map((task) => renderTask(task))}
        </GroupedCard>
      </TasksSection>

      {activeModal === 'articles' && (
        <ReviewArticlesModal
          includeCrawlerFirst
          onClose={() => setActiveModal(null)}
          onResolved={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'add' && <AddKnowledgeModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'ask-agent' && <AskAgentModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'connect-email' && (
        <ConnectExternalEmailModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'invite-team' && <InviteTeamModal onClose={() => setActiveModal(null)} />}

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
    </MainPanel>
  );
}

export default V3Launchpad;
