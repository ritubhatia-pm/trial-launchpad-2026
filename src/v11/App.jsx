import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider } from '@zendesk-ui/react-components';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { V7Launchpad } from '../v10/V7Launchpad';
import { OnboardingFlow } from './OnboardingFlow';
import { AdminCopilotPanel } from './AdminCopilotPanel';
import { AgentChatDock } from './AgentChatDock';
import { AgentFloater } from './AgentFloater';
import { getStoryboardFrameFromSearch } from './storyboardFrames';
import { buildDomainProfile, RETAIL_DEMO_URL } from './domainProfile';
import { tone, type } from './flora';

const RootFill = createGlobalStyle`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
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
  background: #ffffff;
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

/** Company description in the slot the admin copilot prompts used to occupy. */
const BrandIntro = styled.p`
  margin: 0 0 24px;
  max-width: 68ch;
  padding: 14px 16px;
  border-radius: 8px;
  background: ${({ $accent }) => `color-mix(in srgb, ${$accent} 10%, white)`};
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const MainContent = styled.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;

/** Onboarding already built the agent, knowledge, and sample ticket. */
const SET_UP_IN_ONBOARDING = ['ai-agent', 'knowledge', 'ticket'];

/**
 * V11: full-page conversational onboarding → Launchpad + chatbot floater / dock.
 * @param {'default' | 'retail'} flow — retail adds industry confirm + starter skills setup.
 */
export default function App({ flow = 'default' }) {
  const storyboard =
    typeof window !== 'undefined'
      ? getStoryboardFrameFromSearch(window.location.search)
      : null;
  const freezeLaunchpad = storyboard?.stage === 'launchpad';

  const [stage, setStage] = useState(
    freezeLaunchpad ? 'launchpad' : 'onboarding',
  ); // onboarding | launchpad
  const [profile, setProfile] = useState(() =>
    freezeLaunchpad
      ? buildDomainProfile(flow === 'retail' ? RETAIL_DEMO_URL : 'swiftfinance.io')
      : null,
  );
  const [showAgentDock, setShowAgentDock] = useState(
    Boolean(storyboard?.launchpad?.showAgentDock),
  );
  const [showFloater, setShowFloater] = useState(
    freezeLaunchpad ? Boolean(storyboard?.launchpad?.showFloater ?? true) : false,
  );
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(true);

  /** True only for the hand-off from onboarding; reopening from the floater uses the default modal motion. */
  const [agentEntrance, setAgentEntrance] = useState(false);

  // The agent opens in the same frame as the Launchpad, so the page is never
  // shown unblurred and then covered.
  const handleOnboardingComplete = (nextProfile) => {
    setProfile(nextProfile);
    setStage('launchpad');
    setShowFloater(true);
    setAgentEntrance(true);
    setShowAgentDock(true);
  };

  const closeAgentDock = () => {
    setShowAgentDock(false);
    setAgentEntrance(false);
  };
  const openAgentDock = () => setShowAgentDock(true);

  if (stage === 'onboarding') {
    return (
      <ThemeProvider>
        <RootFill />
        <OnboardingFlow
          flow={flow}
          onComplete={handleOnboardingComplete}
        />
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
              hideCopilot
              afterHeader={
                profile?.description ? (
                  <BrandIntro $accent={profile.brandTheme?.accent || '#4F46E5'}>
                    {profile.description}
                  </BrandIntro>
                ) : null
              }
              profile={profile}
              initialDone={SET_UP_IN_ONBOARDING}
              agentViewLabel="View AI agent"
              onViewAgent={openAgentDock}
              welcomeActive={showAgentDock}
              essentialsHeading={
                profile?.brand ? `Review setup for ${profile.brand}` : 'Review your setup'
              }
            />
          </MainContent>
          {copilotOpen ? (
            <AdminCopilotPanel
              goalId={profile?.goalId}
              onClose={() => setCopilotOpen(false)}
            />
          ) : null}
        </MainContainer>

        {showFloater && profile ? (
          <AgentFloater
            hidden={showAgentDock}
            onClick={openAgentDock}
            clearCopilot={copilotOpen}
          />
        ) : null}

        {showAgentDock && profile ? (
          <AgentChatDock
            profile={profile}
            entrance={agentEntrance}
            onClose={closeAgentDock}
            onDone={closeAgentDock}
          />
        ) : null}
      </PageContainer>
    </ThemeProvider>
  );
}
