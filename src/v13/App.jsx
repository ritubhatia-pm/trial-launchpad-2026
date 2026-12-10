import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider } from '@zendesk-ui/react-components';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { DropInFlight } from '../components/LaunchpadMainContent';
import {
  V7AuthoredTaskDoneCard,
  V7Launchpad,
} from '../v10/V7Launchpad';
import { SampleTicketModal } from '../v10/SampleTicketModal';
import { OnboardingFlow } from '../v12/OnboardingFlow';
import { AdminCopilotPanel } from '../v12/AdminCopilotPanel';
import {
  FIGMA_ENGAGEMENT_TASKS,
  FIGMA_ESSENTIALS_SUBCOPY,
  getFigmaEssentialsHeading,
  FIGMA_PRE_COMPLETED,
} from '../v10/engagement/figmaTasks';
import { tone } from '../v12/flora';
import {
  ChangeAnnotationStyles,
  ChangesTogglePanel,
} from './engagement/ChangeAnnotations';
import { GuidanceImplPanel } from './engagement/GuidanceImplPanel';

const SAMPLE_TICKET_ID = 'sample-ticket';

function readShowChangesFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get('changes') === '1';
  } catch {
    return false;
  }
}

function readOpenTaskFromUrl() {
  try {
    const open = new URLSearchParams(window.location.search).get('open');
    if (!open) return null;
    return FIGMA_ENGAGEMENT_TASKS.some((task) => task.id === open) ? open : null;
  } catch {
    return null;
  }
}

function writeShowChangesToUrl(next) {
  try {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set('changes', '1');
    else url.searchParams.delete('changes');
    window.history.replaceState({}, '', url);
  } catch {
    /* ignore */
  }
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const RootFill = createGlobalStyle`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({ theme }) => tone(theme, 'canvas')};
  }

  #root {
    height: 100dvh;
  }

  ::selection {
    background: rgba(3, 54, 61, 0.18);
  }
`;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${({ theme }) => tone(theme, 'canvas')};
`;

const AppHeader = styled.header`
  flex-shrink: 0;
`;

const MainContainer = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`;

const NavAndSubnav = styled.nav`
  display: flex;
  flex-shrink: 0;
`;

const MainContent = styled.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${({ theme }) => tone(theme, 'canvas')};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  & > article {
    background: ${({ theme }) => tone(theme, 'canvas')};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;

const VariantChip = styled.div`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1500;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font-size: 12px;
  line-height: 1.35;
  max-width: 200px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);
`;

/**
 * V13 — stitched journey:
 * Welcome → website → customize trial → "Try your sample ticket" →
 * reply + Solved → Done morphs to checked card → FLIP into essentials →
 * pulse highlights on remaining tasks.
 *
 * @param {'spotlight' | 'almost-done' | 'pulse' | string} highlightVariant
 * @param {'flow' | 'launchpad'} mode — full journey, or launchpad-only design review
 */
export default function App({
  highlightVariant = 'pulse',
  label = 'V13 · Pulse',
  summary = 'Reply + Solved → checked-task drop-in → pulse on remaining essentials.',
  mode = 'flow',
  backHref = '../',
  changes = [],
  /** Flora Tooltip appearance for recommended-task guidance (A1 tip explorations). */
  guidanceAppearance = null,
  /** Show on-screen tip+pulse engineering handoff panel. */
  showGuidanceSpec = false,
}) {
  const launchpadOnly = mode === 'launchpad';
  const openTaskId = useMemo(() => readOpenTaskFromUrl(), []);
  const [stage, setStage] = useState(launchpadOnly ? 'launchpad' : 'onboarding');
  const [profile, setProfile] = useState(null);
  const [showSampleTicket, setShowSampleTicket] = useState(false);
  /** Withhold engagement highlights until the sample-ticket drop-in lands. */
  const [armHighlights, setArmHighlights] = useState(launchpadOnly);
  const [showChanges, setShowChanges] = useState(readShowChangesFromUrl);

  const handleShowChangesToggle = useCallback((next) => {
    setShowChanges(next);
    writeShowChangesToUrl(next);
  }, []);

  const changeLabels = useMemo(() => {
    const map = {};
    changes.forEach((change) => {
      if (change.target) map[change.target] = change.title;
    });
    return map;
  }, [changes]);
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  /* Figma 149:7737 layout frame has no Admin Copilot pane. */
  const [copilotOpen, setCopilotOpen] = useState(!showGuidanceSpec);

  const [dropInKey, setDropInKey] = useState(0);
  const [flight, setFlight] = useState(null);
  const [topSectionReady, setTopSectionReady] = useState(true);
  const [pendingFlight, setPendingFlight] = useState(false);
  const overlayCardRef = useRef(null);
  const firstSlotRef = useRef(null);

  const sampleTicketTask = useMemo(
    () => FIGMA_ENGAGEMENT_TASKS.find((task) => task.id === SAMPLE_TICKET_ID),
    [],
  );

  const DoneCard = useCallback(
    () => <V7AuthoredTaskDoneCard task={sampleTicketTask} />,
    [sampleTicketTask],
  );

  const ticketPayload = useMemo(() => {
    const base = profile?.launchpad?.ticket || profile?.ticket || null;
    if (base) {
      return {
        ...base,
        subject: base.subject || profile?.ticketSubject,
        agentName: base.agentName || profile?.brand || '<username>',
      };
    }
    if (profile?.ticketReply) {
      return {
        customer: profile.ticketFrom || 'Customer',
        subject: profile.ticketSubject,
        message: profile.ticketBody || profile.ticketSubject,
        draft: profile.ticketReply,
        agentName: profile.brand || '<username>',
      };
    }
    return undefined;
  }, [profile]);

  const handleOnboardingComplete = (nextProfile) => {
    setProfile(nextProfile);
    setStage('launchpad');
    setShowSampleTicket(true);
    setArmHighlights(false);
    setTopSectionReady(true);
    setDropInKey(0);
    setFlight(null);
  };

  /** Dismiss without completing — no checkmark, no pulse arm. */
  const closeSampleTicket = () => {
    setShowSampleTicket(false);
  };

  /**
   * Morph finished inside the modal → bump dropInKey, hide in-flow slot,
   * then measure + FLIP (same pattern as V7 agent-chat welcome reveal).
   */
  const handleSampleTicketComplete = () => {
    setDropInKey((k) => k + 1);
    setTopSectionReady(false);
    setPendingFlight(true);
  };

  useLayoutEffect(() => {
    if (!pendingFlight) return;
    setPendingFlight(false);

    const sourceEl = overlayCardRef.current;
    const targetEl = firstSlotRef.current;

    if (!sourceEl || !targetEl || prefersReducedMotion()) {
      setShowSampleTicket(false);
      setTopSectionReady(true);
      window.setTimeout(() => setArmHighlights(true), 120);
      return;
    }

    const source = sourceEl.getBoundingClientRect();
    const target = targetEl.getBoundingClientRect();
    setFlight({ source, target });
    setShowSampleTicket(false);
  }, [pendingFlight]);

  const handleFlightDone = useCallback(() => {
    setFlight(null);
    setTopSectionReady(true);
    window.setTimeout(() => setArmHighlights(true), 180);
  }, []);

  const chip = (
    <>
      {showGuidanceSpec ? <GuidanceImplPanel defaultOpen={false} /> : null}
      <VariantChip>
        <ChangesTogglePanel
          changes={changes}
          showChanges={showChanges}
          onToggle={handleShowChangesToggle}
          backHref={backHref}
        />
      </VariantChip>
    </>
  );

  if (stage === 'onboarding') {
    return (
      <ThemeProvider>
        <RootFill />
        <ChangeAnnotationStyles />
        <OnboardingFlow
          onComplete={handleOnboardingComplete}
          reviewCtaLabel="Try your sample ticket"
          enablePrototypeSkip
        />
        {chip}
      </ThemeProvider>
    );
  }

  const isKnowledge = currentProduct === 'knowledge';
  const isAIAgents = currentProduct === 'ai-agents';

  return (
    <ThemeProvider>
      <RootFill />
      <ChangeAnnotationStyles />
      <PageContainer data-show-changes={showChanges ? 'true' : 'false'}>
        <AppHeader>
          <TopBar
            currentProduct={currentProduct}
            onProductChange={(id) => {
              setCurrentProduct(id);
              setActiveNavItem(0);
              setIsSubnavExpanded(false);
            }}
          />
        </AppHeader>

        <MainContainer>
          <NavAndSubnav aria-label="Admin Center">
            <MainNav
              currentProduct={currentProduct}
              activeNavItem={activeNavItem}
              setActiveNavItem={setActiveNavItem}
              isSubnavExpanded={isSubnavExpanded}
              setIsSubnavExpanded={setIsSubnavExpanded}
            />
            {isKnowledge && isSubnavExpanded && <KnowledgeSubnav />}
            {isAIAgents && isSubnavExpanded && <AIAgentsSubnav />}
          </NavAndSubnav>

          <MainContent id="launchpad-main" tabIndex={-1}>
            <V7Launchpad
              dropInKey={dropInKey}
              topSectionReady={topSectionReady}
              firstSlotRef={firstSlotRef}
              dropInTaskId={SAMPLE_TICKET_ID}
              welcomeActive={showSampleTicket}
              hideCopilot
              profile={profile}
              taskList={FIGMA_ENGAGEMENT_TASKS}
              useAuthoredTasks
              highlightTaskId={openTaskId || 'ai-agent'}
              highlightVariant={
                armHighlights && (!openTaskId || openTaskId === 'ai-agent')
                  ? highlightVariant
                  : null
              }
              guidanceAppearance={guidanceAppearance}
              essentialsHeading={getFigmaEssentialsHeading(profile?.brand)}
              essentialsSubcopy={FIGMA_ESSENTIALS_SUBCOPY}
              initialModal={null}
              initialDone={
                launchpadOnly
                  ? openTaskId === SAMPLE_TICKET_ID
                    ? []
                    : FIGMA_PRE_COMPLETED
                  : null
              }
              initialSelectedId={openTaskId}
              showChanges={showChanges}
              changeLabels={changeLabels}
            />
          </MainContent>
          {copilotOpen ? (
            <AdminCopilotPanel onClose={() => setCopilotOpen(false)} />
          ) : null}
        </MainContainer>

        {!launchpadOnly && showSampleTicket ? (
          <SampleTicketModal
            onClose={closeSampleTicket}
            onComplete={handleSampleTicketComplete}
            cardRef={overlayCardRef}
            doneCard={DoneCard}
            ticket={ticketPayload}
          />
        ) : null}

        {!launchpadOnly && flight ? (
          <DropInFlight
            source={flight.source}
            target={flight.target}
            onDone={handleFlightDone}
          >
            <DoneCard />
          </DropInFlight>
        ) : null}

        {chip}
      </PageContainer>
    </ThemeProvider>
  );
}
