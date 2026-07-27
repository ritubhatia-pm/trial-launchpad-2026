import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import styled from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { LaunchpadMainContent, DropInFlight } from './components/LaunchpadMainContent';
import { PrototypeNav } from './components/PrototypeNav';
import { TrialWelcome } from './components/TrialWelcome';
import { PostTrialPlaceholder } from './components/PrototypePlaceholders';
import { WelcomeAgentModal } from './components/ReviewModals';
import './App.css';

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

function App() {
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  const [screen, setScreen] = useState('launchpad');
  const [resetKey, setResetKey] = useState(0);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  // Status of the launchpad's first section on load. Default 'next' (In progress);
  // Skipping the Trial Welcome opens the launchpad with it 'not-started'.
  const [firstSectionStatus, setFirstSectionStatus] = useState('next');
  // Incremented when the welcome modal is completed intentionally. A genuine
  // increment tells the launchpad to render the new top section (TrialTopSection,
  // Figma 801:27494) in its first slot (replacing EasyOnesCard).
  const [dropInKey, setDropInKey] = useState(0);
  // FLIP shared-element flight state. `flight` holds the measured source/target
  // rects while the card travels from the overlay into the page; `topSectionReady`
  // keeps the in-flow section hidden (but laid out, for measuring) until it lands;
  // `pendingFlight` triggers the measure pass after the in-flow section renders.
  const [flight, setFlight] = useState(null);
  const [topSectionReady, setTopSectionReady] = useState(true);
  const [pendingFlight, setPendingFlight] = useState(false);
  const overlayCardRef = useRef(null); // the modal's morphed "done" card (SOURCE)
  const firstSlotRef = useRef(null); // the in-flow top section slot (TARGET)

  const handleProductChange = (productId) => {
    setCurrentProduct(productId);
    setActiveNavItem(0);
    setIsSubnavExpanded(false);
  };

  // Switch screens and always bump the reset key so re-selecting the current
  // screen still remounts it back to its onload state (a fresh refresh).
  const handleSelectScreen = (id) => {
    setShowWelcomeModal(false);
    setFirstSectionStatus('next');
    setScreen(id);
    setResetKey((k) => k + 1);
  };

  // Skip on the Trial Welcome screen: go straight to the launchpad with the
  // first section open but "Not started" (Figma 766:18295), no welcome flow.
  const handleWelcomeSkip = () => {
    setShowWelcomeModal(false);
    setFirstSectionStatus('not-started');
    setScreen('launchpad');
    setResetKey((k) => k + 1);
  };

  // Trial Welcome loader finished: reveal the real launchpad behind the scrim,
  // then show the post-load agent modal over it.
  const handleWelcomeComplete = () => {
    setScreen('launchpad');
    setShowWelcomeModal(true);
  };

  // Welcome modal closed by any path (X, Escape, overlay, or a footer button):
  // always hide it. No reveal sequence here — that's gated on completion below.
  const handleWelcomeClose = () => {
    setShowWelcomeModal(false);
  };

  // Welcome modal completed intentionally ("I'm done for now"), AFTER its
  // morph-crossfade to the "done" card. Render the in-flow top section (hidden)
  // and queue a measure pass; the launchpad shows it in the first slot this same
  // commit, so the layout effect below can measure its target rect. Plain closes
  // (X/Escape/overlay) never call this, so they leave the launchpad untouched.
  const handleWelcomeReveal = () => {
    setDropInKey((k) => k + 1);
    setTopSectionReady(false);
    setPendingFlight(true);
  };

  // Measure pass (runs after the in-flow top section has rendered, before paint).
  // Measure the overlay card (SOURCE) and the in-flow slot (TARGET), then start
  // the FLIP flight and unmount the modal in the SAME synchronous commit so the
  // moving clone takes over with no flash. Reduced motion / missing refs skip the
  // travel and simply reveal the section in place.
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
    setShowWelcomeModal(false); // hand off to the flight clone (no modal close anim)
  }, [pendingFlight]);

  // Flight landed: drop the moving clone and reveal the real in-flow section in
  // the same commit (they share the exact rect, so the handoff is seamless).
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
        return <PostTrialPlaceholder key={resetKey} />;
      case 'launchpad':
      default:
        return (
          <LaunchpadMainContent
            key={resetKey}
            dropInKey={dropInKey}
            topSectionReady={topSectionReady}
            firstSlotRef={firstSlotRef}
            welcomeActive={showWelcomeModal}
            firstSectionStatus={firstSectionStatus}
          />
        );
    }
  };

  const isKnowledge = currentProduct === 'knowledge';
  const isAIAgents = currentProduct === 'ai-agents';

  return (
    <ThemeProvider theme={floraTheme}>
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
          />
        )}

        {flight && (
          <DropInFlight
            source={flight.source}
            target={flight.target}
            onDone={handleFlightDone}
          />
        )}
      </PageContainer>
    </ThemeProvider>
  );
}

export default App;
