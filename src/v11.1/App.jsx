import { useEffect, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { V7Launchpad } from '../v10/V7Launchpad';
import { OnboardingFlow } from '../v11/OnboardingFlow';
import { AgentChatDock } from '../v11/AgentChatDock';
import { AgentFloater } from '../v11/AgentFloater';
import { ConfettiBurst } from '../v11/ConfettiBurst';

const floraTheme = {
  ...DEFAULT_THEME,
  borderRadii: {
    ...DEFAULT_THEME.borderRadii,
    sm: '4px',
    md: '8px',
    lg: '16px',
  },
};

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
 * V11.1: same story onboarding as V11, presented as a modal over a
 * blurred Launchpad shell — plus chatbot floater / dock on complete.
 */
export default function App() {
  const [stage, setStage] = useState('onboarding'); // onboarding | launchpad
  const [profile, setProfile] = useState(null);
  const [showAgentDock, setShowAgentDock] = useState(false);
  const [showFloater, setShowFloater] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);

  const onboardingActive = stage === 'onboarding';

  useEffect(() => {
    if (!showConfetti) return undefined;
    const t = window.setTimeout(() => setShowConfetti(false), 3200);
    return () => window.clearTimeout(t);
  }, [showConfetti]);

  // Keep background scroll locked while the onboarding modal is open.
  useEffect(() => {
    if (!onboardingActive) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [onboardingActive]);

  const handleOnboardingComplete = (nextProfile) => {
    setProfile(nextProfile);
    setStage('launchpad');
    setShowFloater(true);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) setShowConfetti(true);
    // Floater lands first, then the dock expands out of it.
    window.setTimeout(() => setShowAgentDock(true), prefersReduced ? 80 : 420);
  };

  const handleOnboardingSkip = () => {
    setStage('launchpad');
    setProfile(null);
    setShowFloater(false);
    setShowAgentDock(false);
  };

  const closeAgentDock = () => setShowAgentDock(false);
  const openAgentDock = () => setShowAgentDock(true);

  const isKnowledge = currentProduct === 'knowledge';
  const isAIAgents = currentProduct === 'ai-agents';

  return (
    <ThemeProvider theme={floraTheme}>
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
              topSectionReady={!onboardingActive}
              welcomeActive={onboardingActive || showAgentDock}
            />
          </MainContent>
        </MainContainer>

        {onboardingActive ? (
          <OnboardingFlow
            presentation="modal"
            onComplete={handleOnboardingComplete}
            onSkip={handleOnboardingSkip}
          />
        ) : null}

        {showConfetti ? <ConfettiBurst count={220} /> : null}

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
