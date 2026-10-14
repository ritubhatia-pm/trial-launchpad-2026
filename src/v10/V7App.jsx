import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { DropInFlight } from '../components/LaunchpadMainContent';
import { V7PostTrialLaunchpadScreen } from './V7PostTrialLaunchpad';
import { TrialWelcome } from './TrialWelcome';
import { WelcomeAgentModal } from './ReviewModals';
import { V7FirstTaskDoneCard, V7Launchpad, V7_WELCOME_DONE_WIDTH } from './V7Launchpad';
import { buildDomainProfile } from './domainProfile';
import { usePrototypeScreenState } from '../prototype/prototypeCatalog';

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
`;

const SkipLink = styled.a`
  position: absolute;
  left: 12px;
  top: 12px;
  z-index: 2000;
  padding: 10px 14px;
  border-radius: 8px;
  background: #2f3130;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;

  &:not(:focus) {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    width: 1px;
    overflow: hidden;
    white-space: nowrap;
  }
`;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
`;

const AppHeader = styled.header`
  flex-shrink: 0;
  max-width: 100%;
`;

const MainContainer = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;
`;

const NavAndSubnav = styled.nav`
  display: flex;
  flex-shrink: 0;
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
  padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px));

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;

function V7App() {
  const launchModal = new URLSearchParams(window.location.search).get('modal');
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  const [screen, setScreen] = usePrototypeScreenState(launchModal === 'ask-agent' ? 'launchpad' : 'welcome');
  const [resetKey, setResetKey] = useState(0);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('joescoffee.com');
  const [dropInKey, setDropInKey] = useState(0);
  const [flight, setFlight] = useState(null);
  const [topSectionReady, setTopSectionReady] = useState(true);
  const [pendingFlight, setPendingFlight] = useState(false);
  const overlayCardRef = useRef(null);
  const firstSlotRef = useRef(null);
  const domainProfile = buildDomainProfile(websiteUrl);

  const handleProductChange = (productId) => {
    setCurrentProduct(productId);
    setActiveNavItem(0);
    setIsSubnavExpanded(false);
  };

  const handleWelcomeSkip = () => {
    setShowWelcomeModal(false);
    setScreen('launchpad');
    setResetKey((k) => k + 1);
  };

  const handleWelcomeComplete = (url) => {
    if (typeof url === 'string' && url.trim()) {
      setWebsiteUrl(url.trim());
    }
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
        return <V7PostTrialLaunchpadScreen key={resetKey} />;
      case 'launchpad':
      default:
        return (
          <V7Launchpad
            key={resetKey}
            dropInKey={dropInKey}
            topSectionReady={topSectionReady}
            firstSlotRef={firstSlotRef}
            welcomeActive={showWelcomeModal}
            initialModal={launchModal}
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
        <SkipLink href="#launchpad-main">Skip to launchpad</SkipLink>

        <AppHeader>
          <TopBar currentProduct={currentProduct} onProductChange={handleProductChange} />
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
            {renderScreen()}
          </MainContent>
        </MainContainer>

        {showWelcomeModal && (
          <WelcomeAgentModal
            onClose={handleWelcomeClose}
            onComplete={handleWelcomeReveal}
            cardRef={overlayCardRef}
            doneCard={V7FirstTaskDoneCard}
            doneWidth={V7_WELCOME_DONE_WIDTH}
            profile={domainProfile}
          />
        )}

        {flight && (
          <DropInFlight
            source={flight.source}
            target={flight.target}
            onDone={handleFlightDone}
          >
            <V7FirstTaskDoneCard />
          </DropInFlight>
        )}
      </PageContainer>
    </ThemeProvider>
  );
}

export default V7App;
