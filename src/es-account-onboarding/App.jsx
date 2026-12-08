import { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import { ThemeProvider, DEFAULT_THEME } from '@zendeskgarden/react-theming'
import { TopBar } from 'zendesk-globalnav-template/chrome'
import { MainNav } from 'zendesk-globalnav-template/chrome'
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome'
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome'
import { Launchpad } from './Launchpad'
import { flora } from './tokens'

const floraTheme = {
  ...DEFAULT_THEME,
  borderRadii: {
    ...DEFAULT_THEME.borderRadii,
    sm: '4px',
    md: '8px',
    lg: '16px',
  },
}

const RootFill = createGlobalStyle`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    min-height: 100%;
    background: ${flora.canvas};
  }

  #root {
    height: 100dvh;
  }
`

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${flora.canvas};
`

const MainContainer = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`

const NavAndSubnav = styled.nav`
  display: flex;
  flex-shrink: 0;
`

const MainContent = styled.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${flora.canvas};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`

const ProtoChip = styled.div`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 900;
  max-width: 220px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font-size: 12px;
  line-height: 1.35;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);
`

export default function App() {
  const [activeNavItem, setActiveNavItem] = useState(0)
  const [currentProduct, setCurrentProduct] = useState('admin-center')
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false)

  const isKnowledge = currentProduct === 'knowledge'
  const isAIAgents = currentProduct === 'ai-agents'

  return (
    <ThemeProvider theme={floraTheme}>
      <RootFill />
      <PageContainer>
        <TopBar
          currentProduct={currentProduct}
          onProductChange={(productId) => {
            setCurrentProduct(productId)
            setActiveNavItem(0)
            setIsSubnavExpanded(false)
          }}
        />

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
            <Launchpad />
          </MainContent>
        </MainContainer>

        <ProtoChip data-prototype="es-account-onboarding">
          ES Account Onboarding · 7 collections · not trial Launchpad
        </ProtoChip>
      </PageContainer>
    </ThemeProvider>
  )
}
