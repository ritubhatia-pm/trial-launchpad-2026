import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider } from '@zendesk-ui/react-components';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { V7Launchpad } from '../v10/V7Launchpad';
import { OnboardingFlow } from './OnboardingFlow';
import { AgentChatDock } from './AgentChatDock';
import { AgentFloater } from './AgentFloater';
import { getStoryboardFrameFromSearch } from './storyboardFrames';
import { buildDomainProfile } from './domainProfile';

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
    freezeLaunchpad ? buildDomainProfile('swiftfinance.io') : null,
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

  const handleOnboardingComplete = (nextProfile) => {
    setProfile(nextProfile);
    setStage('launchpad');
    setShowFloater(true);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    // Floater lands, then centered Ask-agent modal reveals.
    window.setTimeout(() => setShowAgentDock(true), prefersReduced ? 80 : 560);
  };

  const handleOnboardingSkip = () => {
    setStage('launchpad');
    setProfile(null);
    setShowFloater(false);
    setShowAgentDock(false);
  };

  const closeAgentDock = () => setShowAgentDock(false);
  const openAgentDock = () => setShowAgentDock(true);

  if (stage === 'onboarding') {
    return (
      <ThemeProvider>
        <RootFill />
        <OnboardingFlow
          flow={flow}
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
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
              welcomeActive={showAgentDock}
              essentialsHeading={
                profile?.brand ? `Review setup for ${profile.brand}` : 'Review your setup'
              }
            />
          </MainContent>
        </MainContainer>

        {showFloater && profile ? (
          <AgentFloater hidden={showAgentDock} onClick={openAgentDock} />
        ) : null}

        {showAgentDock && profile ? (
          <AgentChatDock
            profile={profile}
            onClose={closeAgentDock}
            onDone={closeAgentDock}
          />
        ) : null}
      </PageContainer>
    </ThemeProvider>
  );
}
