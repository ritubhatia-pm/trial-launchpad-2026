import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider } from '@zendesk-ui/react-components';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { V7Launchpad } from '../v10/V7Launchpad';
import { SampleTicketModal } from '../v10/SampleTicketModal';
import { OnboardingFlow } from '../v12/OnboardingFlow';
import { AdminCopilotPanel } from '../v12/AdminCopilotPanel';
import {
  FIGMA_ENGAGEMENT_TASKS,
  FIGMA_PRE_COMPLETED,
} from '../v10/engagement/figmaTasks';
import { tone } from '../v12/flora';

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
  max-width: 260px;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);

  a {
    color: #d1f470;
    text-decoration: none;
    font-weight: 600;
  }

  a:hover {
    text-decoration: underline;
  }
`;

/**
 * V13 — stitched journey:
 * Welcome → website → customize trial → "Try your sample ticket" →
 * sample ticket modal → Launchpad with 1 done + stronger remaining highlights.
 *
 * @param {'spotlight-strong' | 'callout-strong' | 'pulse-strong'} highlightVariant
 */
export default function App({
  highlightVariant = 'spotlight-strong',
  label = 'V13 · Spotlight strong',
  summary = 'Stronger emphasis on unfinished essentials after sample-ticket handoff.',
}) {
  const [stage, setStage] = useState('onboarding'); // onboarding | launchpad
  const [profile, setProfile] = useState(null);
  const [showSampleTicket, setShowSampleTicket] = useState(false);
  /** Withhold engagement highlights until sample ticket modal is dismissed. */
  const [armHighlights, setArmHighlights] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(true);

  const handleOnboardingComplete = (nextProfile) => {
    setProfile(nextProfile);
    setStage('launchpad');
    setShowSampleTicket(true);
    setArmHighlights(false);
  };

  const closeSampleTicket = () => {
    setShowSampleTicket(false);
    // Beat after modal exit so highlights animate onto a clear launchpad.
    window.setTimeout(() => setArmHighlights(true), 280);
  };

  if (stage === 'onboarding') {
    return (
      <ThemeProvider>
        <RootFill />
        <OnboardingFlow
          onComplete={handleOnboardingComplete}
          reviewCtaLabel="Try your sample ticket"
        />
        <VariantChip>
          <strong>{label}</strong>
          <span>{summary}</span>
          <a href="../">All V13 variants</a>
        </VariantChip>
      </ThemeProvider>
    );
  }

  const isKnowledge = currentProduct === 'knowledge';
  const isAIAgents = currentProduct === 'ai-agents';

  return (
    <ThemeProvider>
      <RootFill />
      <PageContainer>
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
              topSectionReady
              hideCopilot={false}
              profile={profile}
              taskList={FIGMA_ENGAGEMENT_TASKS}
              useAuthoredTasks
              initialDone={FIGMA_PRE_COMPLETED}
              animateInitialDone
              highlightTaskId="ai-agent"
              highlightVariant={armHighlights ? highlightVariant : null}
              essentialsHeading={
                profile?.brand
                  ? `See what your trial can do for ${profile.brand}.`
                  : 'See what your trial can do.'
              }
              initialModal={null}
            />
          </MainContent>
          {copilotOpen ? (
            <AdminCopilotPanel onClose={() => setCopilotOpen(false)} />
          ) : null}
        </MainContainer>

        {showSampleTicket ? (
          <SampleTicketModal
            onClose={closeSampleTicket}
            ticket={(() => {
              const base =
                profile?.launchpad?.ticket || profile?.ticket || null;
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
            })()}
          />
        ) : null}

        <VariantChip>
          <strong>{label}</strong>
          <span>{summary}</span>
          <a href="../">All V13 variants</a>
        </VariantChip>
      </PageContainer>
    </ThemeProvider>
  );
}
