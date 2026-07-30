import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { DropInFlight } from '../components/LaunchpadMainContent';
import { V4PostTrialLaunchpadScreen } from '../v4/V4PostTrialLaunchpad';
import { PrototypeNav } from '../components/PrototypeNav';
import { TrialWelcome } from '../components/TrialWelcome';
import { WelcomeAgentModal } from '../components/ReviewModals';
import { V5FirstTaskDoneCard, V5Launchpad, V5_WELCOME_DONE_WIDTH } from './V5Launchpad';

// Flora theme configuration with increased border radius for modern, rounded appearance
const floraTheme = {
  ...DEFAULT_THEME,
  borderRadii: {
    ...DEFAULT_THEME.borderRadii,
    sm: '4px',  // Increased from 2px
    md: '8px',  // Increased from 4px
    lg: '16px', // Increased from 8px
  },
};

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Mirrors src/App.css so the V2 entry fills the viewport without touching V1's css.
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
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`;

const MainContainer = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NavAndSubnav = styled.div`
  display: flex;
`;

const MainContent = styled.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  margin-top: 4px;
  isolation: isolate;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  flex: 1;
  align-self: stretch;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;

function V5App() {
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

  // "I'm done for now": morph to the V2 section-1 done row, then FLIP into the
  // launchpad's first accordion slot.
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
        return <V4PostTrialLaunchpadScreen key={resetKey} />;
      case 'launchpad':
      default:
        return (
          <V5Launchpad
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

          <MainContent>
            {renderScreen()}
          </MainContent>
        </MainContainer>

        <PrototypeNav current={screen} onSelect={handleSelectScreen} />

        {showWelcomeModal && (
          <WelcomeAgentModal
            onClose={handleWelcomeClose}
            onComplete={handleWelcomeReveal}
            cardRef={overlayCardRef}
            doneCard={V5FirstTaskDoneCard}
            doneWidth={V5_WELCOME_DONE_WIDTH}
          />
        )}

        {flight && (
          <DropInFlight
            source={flight.source}
            target={flight.target}
            onDone={handleFlightDone}
          >
            <V5FirstTaskDoneCard />
          </DropInFlight>
        )}
      </PageContainer>
    </ThemeProvider>
  );
}

export default V5App;
