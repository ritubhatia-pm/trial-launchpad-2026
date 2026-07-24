import { useState } from 'react';
import styled from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { LaunchpadMainContent } from './components/LaunchpadMainContent';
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
  colors: {
    ...DEFAULT_THEME.colors,
    primaryHue: 'grey', // Use grey hue for black/dark buttons
  },
  components: {
    // Make buttons more rounded with Flora styling
    'buttons.button': (props) => {
      if (props.isPrimary) {
        return `
          border-radius: 8px;
          background-color: #2f3130;
          color: #fff;
          &:hover {
            background-color: #1f2120;
          }
        `;
      }
      return `
        border-radius: 8px;
      `;
    },
  },
};

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  background-color: #f8f9f9;
  position: relative;
  isolation: isolate;
`;

const MainContainer = styled.div`
  display: flex;
  flex: 1;
  width: 100%;
  z-index: 1;
  overflow: hidden;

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

  const handleProductChange = (productId) => {
    setCurrentProduct(productId);
    setActiveNavItem(0);
    setIsSubnavExpanded(false);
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
            <LaunchpadMainContent />
          </MainContent>
        </MainContainer>
      </PageContainer>
    </ThemeProvider>
  );
}

export default App;
