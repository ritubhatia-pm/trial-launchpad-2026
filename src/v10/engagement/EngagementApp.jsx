import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import { V7Launchpad } from '../V7Launchpad';
import { FIGMA_ENGAGEMENT_TASKS, FIGMA_PRE_COMPLETED } from './figmaTasks';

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
  max-width: 240px;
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
 * Launchpad engagement experiment from Figma Trial Launchpad Enhancement.
 * Lands with only the first essential done, then draws attention to the
 * remaining four unfinished cards.
 */
export default function EngagementApp({ variant, label, summary }) {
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
            <V7Launchpad
              hideCopilot={false}
              taskList={FIGMA_ENGAGEMENT_TASKS}
              useAuthoredTasks
              initialDone={FIGMA_PRE_COMPLETED}
              animateInitialDone
              highlightTaskId="ai-agent"
              highlightVariant={variant}
            />
          </MainContent>
        </MainContainer>

        <VariantChip>
          <strong>{label}</strong>
          <span>{summary}</span>
          <a href="../">All variants</a>
        </VariantChip>
      </PageContainer>
    </ThemeProvider>
  );
}
