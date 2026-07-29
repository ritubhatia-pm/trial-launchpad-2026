import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { DropInFlight, PostTrialLaunchpadScreen } from '../components/LaunchpadMainContent';
import { PrototypeNav } from '../components/PrototypeNav';
import { TrialWelcome } from '../components/TrialWelcome';
import { WelcomeAgentModal } from '../components/ReviewModals';
import { V3FirstTaskDoneCard, V3Launchpad, V3_WELCOME_DONE_WIDTH } from './V3Launchpad';

const floraTheme = {
  ...DEFAULT_THEME,
  borderRadii: {
    ...DEFAULT_THEME.borderRadii,
    sm: '4px',
    md: '8px',
    lg: '16px',
  },
};

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const RootFill = createGlobalStyle`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`;

const MainContainer = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`;

const NavAndSubnav = styled.div`
  display: flex;
`;

const MainContent = styled.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-left: 1px solid #d8dcde;
  box-shadow: 0 4px 8px rgba(10, 13, 14, 0.16);
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
`;

function V3App() {
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  const [screen, setScreen] = useState('welcome');
  const [resetKey, setResetKey] = useState(0);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [dropInKey, setDropInKey] = useState(0);
  const [flight, setFlight] = useState(null);
  const [topSectionReady, setTopSectionReady] = useState(true);
  const [pendingFlight, setPendingFlight] = useState(false);
  const overlayCardRef = useRef(null);
  const firstSlotRef = useRef(null);

  const handleProductChange = (productId) => {
    setCurrentProduct(productId);
    setActiveNavItem(0);
    setIsSubnavExpanded(false);
  };

  const handleSelectScreen = (id) => {
    setShowWelcomeModal(false);
    setFlight(null);
    setTopSectionReady(true);
    setPendingFlight(false);
    setScreen(id);
    setResetKey((k) => k + 1);
  };

  const handleWelcomeSkip = () => {
    setShowWelcomeModal(false);
    setScreen('launchpad');
    setResetKey((k) => k + 1);
  };

  const handleWelcomeComplete = () => {
    setScreen('launchpad');
    setShowWelcomeModal(true);
  };

  const handleWelcomeClose = () => {
    setShowWelcomeModal(false);
  };

  const handleWelcomeReveal = () => {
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
      setShowWelcomeModal(false);
      setTopSectionReady(true);
      return;
    }

    const source = sourceEl.getBoundingClientRect();
    const target = targetEl.getBoundingClientRect();
    setFlight({ source, target });
    setShowWelcomeModal(false);
  }, [pendingFlight]);

  const handleFlightDone = useCallback(() => {
    setFlight(null);
    setTopSectionReady(true);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return (
          <TrialWelcome
            key={resetKey}
            onComplete={handleWelcomeComplete}
            onSkip={handleWelcomeSkip}
          />
        );
      case 'post-trial':
        return <PostTrialLaunchpadScreen key={resetKey} />;
      case 'launchpad':
      default:
        return (
          <V3Launchpad
            key={resetKey}
            dropInKey={dropInKey}
            topSectionReady={topSectionReady}
            firstSlotRef={firstSlotRef}
            welcomeActive={showWelcomeModal}
          />
        );
    }
  };

  const isKnowledge = currentProduct === 'knowledge';
  const isAIAgents = currentProduct === 'ai-agents';

  return (
    <ThemeProvider theme={floraTheme}>
      <RootFill />
      <PageContainer>
        <TopBar currentProduct={currentProduct} onProductChange={handleProductChange} />

        <MainContainer>
          <NavAndSubnav>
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

          <MainContent>{renderScreen()}</MainContent>
        </MainContainer>

        <PrototypeNav current={screen} onSelect={handleSelectScreen} />

        {showWelcomeModal && (
          <WelcomeAgentModal
            onClose={handleWelcomeClose}
            onComplete={handleWelcomeReveal}
            cardRef={overlayCardRef}
            doneCard={V3FirstTaskDoneCard}
            doneWidth={V3_WELCOME_DONE_WIDTH}
          />
        )}

        {flight && (
          <DropInFlight source={flight.source} target={flight.target} onDone={handleFlightDone}>
            <V3FirstTaskDoneCard />
          </DropInFlight>
        )}
      </PageContainer>
    </ThemeProvider>
  );
}

export default V3App;
