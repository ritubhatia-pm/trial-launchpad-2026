import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ThemeProvider } from '@zendesk-ui/react-components';
import { TopBar } from 'zendesk-globalnav-template/chrome';
import { MainNav } from 'zendesk-globalnav-template/chrome';
import { KnowledgeSubnav } from 'zendesk-globalnav-template/chrome';
import { AIAgentsSubnav } from 'zendesk-globalnav-template/chrome';
import ShoppingCartFillIcon from '@zendeskgarden/svg-icons/src/16/shopping-cart-fill.svg?react';
import { V7Launchpad } from '../v10/V7Launchpad';
import { OnboardingFlow } from './OnboardingFlow';
import { AdminCopilotPanel } from './AdminCopilotPanel';
import { AgentChatDock } from './AgentChatDock';
import { AgentFloater } from './AgentFloater';
import { getStoryboardFrameFromSearch } from './storyboardFrames';
import {
  buildDescriptionProfile,
  buildDomainProfile,
  RETAIL_DEMO_URL,
} from './domainProfile';
import { tone } from './flora';

const RootFill = createGlobalStyle`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: ${({ theme }) => tone(theme, 'canvas')};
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
  background: ${({ theme }) => tone(theme, 'canvas')};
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
  background: ${({ theme }) => tone(theme, 'canvas')};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  /* Shared V7 launchpad shell defaults to white; keep the page fill as bg-subtle. */
  & > article {
    background: ${({ theme }) => tone(theme, 'canvas')};
  }

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;

/** Leave Launchpad checklist unchecked on handoff — setup is shown in onboarding, not as pre-done tasks. */
const SET_UP_IN_ONBOARDING = [];

/** Only when the user confirmed retail in onboarding; sits between Knowledge and Ticket. */
const RETAIL_LAUNCHPAD_TASKS = [
  {
    after: 'knowledge',
    task: {
      id: 'retail-skills',
      title: 'Automate retail requests',
      description:
        'Your AI agent can track orders, start returns, and answer sizing questions.',
      actions: [
        { label: 'Review retail skills', icon: ShoppingCartFillIcon, variant: 'primary' },
      ],
    },
  },
];

/**
 * V12: full-page conversational onboarding → Launchpad + chatbot floater / dock.
 * Forked from V11 for ongoing iteration.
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
  const [profile, setProfile] = useState(() => {
    if (!freezeLaunchpad) return null;
    if (storyboard?.launchpad?.fromDescription) {
      return buildDescriptionProfile(
        storyboard.launchpad.businessDescription ||
          'Clayfolk is a small pottery brand based in Denver, Colorado, making colorful planters and home goods by hand.',
      );
    }
    return buildDomainProfile(
      flow === 'retail' ? RETAIL_DEMO_URL : 'swiftfinance.io',
    );
  });
  const [showAgentDock, setShowAgentDock] = useState(
    Boolean(storyboard?.launchpad?.showAgentDock),
  );
  const [showFloater, setShowFloater] = useState(
    freezeLaunchpad ? Boolean(storyboard?.launchpad?.showFloater ?? true) : false,
  );
  const [activeNavItem, setActiveNavItem] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('admin-center');
  const [isSubnavExpanded, setIsSubnavExpanded] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(true);

  /** True only for the hand-off from onboarding; reopening from the floater uses the default modal motion. */
  const [agentEntrance, setAgentEntrance] = useState(false);

  // The agent opens in the same frame as the Launchpad, so the page is never
  // shown unblurred and then covered.
  const handleOnboardingComplete = (nextProfile) => {
    setProfile(nextProfile);
    setStage('launchpad');
    setShowFloater(true);
    setAgentEntrance(true);
    setShowAgentDock(true);
  };

  const closeAgentDock = () => {
    setShowAgentDock(false);
    setAgentEntrance(false);
  };
  const openAgentDock = () => setShowAgentDock(true);

  if (stage === 'onboarding') {
    return (
      <ThemeProvider>
        <RootFill />
        <OnboardingFlow
          flow={flow}
          onComplete={handleOnboardingComplete}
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
              hideCopilot
              profile={profile}
              initialDone={SET_UP_IN_ONBOARDING}
              extraTasks={profile?.flow === 'retail' ? RETAIL_LAUNCHPAD_TASKS : null}
              agentViewLabel="View AI agent"
              onViewAgent={openAgentDock}
              welcomeActive={showAgentDock}
              essentialsHeading={
                profile?.brand
                  ? `See what your trial can do for ${profile.brand}.`
                  : 'See what your trial can do.'
              }
            />
          </MainContent>
          {copilotOpen ? (
            <AdminCopilotPanel onClose={() => setCopilotOpen(false)} />
          ) : null}
        </MainContainer>

        {showFloater && profile ? (
          <AgentFloater
            hidden={showAgentDock}
            onClick={openAgentDock}
            clearCopilot={copilotOpen}
          />
        ) : null}

        {showAgentDock && profile ? (
          <AgentChatDock
            profile={profile}
            entrance={agentEntrance}
            onClose={closeAgentDock}
            onDone={closeAgentDock}
          />
        ) : null}
      </PageContainer>
    </ThemeProvider>
  );
}
