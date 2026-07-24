import { useState } from 'react';
import styled from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { LaunchpadMainContent } from './components/LaunchpadMainContent';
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
  // Incremented when the welcome-flow modal is dismissed, which tells the
  // launchpad to (re)play the two AI-agent rows' entrance animation.
  const [animateAgentRowsKey, setAnimateAgentRowsKey] = useState(0);

  const handleProductChange = (productId) => {
    setCurrentProduct(productId);
    setActiveNavItem(0);
    setIsSubnavExpanded(false);
  };

  // Switch screens and always bump the reset key so re-selecting the current
  // screen still remounts it back to its onload state (a fresh refresh).
  const handleSelectScreen = (id) => {
    setShowWelcomeModal(false);
    setScreen(id);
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

  // Welcome modal completed intentionally ("Next" / "I'm done for now"): bump
  // the key so the launchpad plays the first-section reveal sequence. Plain
  // closes (X/Escape/overlay) never call this, so they leave the section static.
  const handleWelcomeReveal = () => {
    setAnimateAgentRowsKey((k) => k + 1);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <TrialWelcome key={resetKey} onComplete={handleWelcomeComplete} />;
      case 'post-trial':
        return <PostTrialPlaceholder key={resetKey} />;
      case 'launchpad':
      default:
        return (
          <LaunchpadMainContent key={resetKey} animateAgentRowsKey={animateAgentRowsKey} />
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
          <WelcomeAgentModal onClose={handleWelcomeClose} onComplete={handleWelcomeReveal} />
        )}
      </PageContainer>
    </ThemeProvider>
  );
}

export default App;
