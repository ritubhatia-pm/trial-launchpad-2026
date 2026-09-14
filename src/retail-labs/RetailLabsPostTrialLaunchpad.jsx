import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { LG, MD, SM } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import TeamPerformanceEmptyIllustration from '../assets/team-performance-empty.svg?react';
import launchpadIllustration from '../assets/v2-launchpad-illustration.png';
import { LaunchpadSkeleton } from '../components/LaunchpadMainContent';
import {
  RetailLabsContentArea,
  RetailLabsCopilotSection,
  RetailLabsLaunchpadPageHeader,
  RetailLabsTrialEssentialsAccordion,
} from './RetailLabsLaunchpad';

const palette = PALETTE;

const flora = {
  defaultFg: '#2f3941',
  descFg: '#68737d',
  eyebrowFg: '#646864',
  cardBorder: '#dcdcda',
  linkFg: '#406cc4',
  emphasis: '#2f3130',
  placeholderFg: '#eae9e8',
  visualBorder: '#d8dcde',
  green100: '#f0f3e3',
};

const POST_TRIAL_HOLD_MS = 1800;
const SECTION_STAGGER_MS = 110;
const SECTION_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
const VISUAL_PANE_WIDTH = 392;

const sectionRiseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const RevealSection = styled.section`
  animation: ${sectionRiseIn} 0.55s ${SECTION_EASING} both;
  animation-delay: ${({ $index = 0 }) => $index * SECTION_STAGGER_MS}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const PostTrialStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const SectionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const EmptyStateCard = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  background: ${palette.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`;

const EmptyStateIllustration = styled.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

const EmptyStateText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

const ExploreHeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const ExploreHeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

const TabsRow = styled.div`
  display: flex;
  border-bottom: 1px solid ${flora.cardBorder};
`;

const ExploreTab = styled.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({ $active }) => ($active ? flora.linkFg : flora.emphasis)};
  cursor: pointer;
  border-bottom: 3px solid ${({ $active }) => ($active ? flora.linkFg : 'transparent')};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${flora.defaultFg};
  }
`;

const GroupedCardShell = styled.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${palette.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const ExploreList = styled.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${flora.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${palette.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${flora.cardBorder};
    border-bottom: none;
  }
`;

const ExploreRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${flora.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`;

const ExploreRowText = styled.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`;

const ExploreRowSubtitle = styled(SM)`
  && {
    margin: 0;
    color: ${flora.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`;

const ChevronButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${palette.grey[600]};
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`;

const IllustrationPane = styled.div`
  flex: 0 0 ${VISUAL_PANE_WIDTH}px;
  width: ${VISUAL_PANE_WIDTH}px;
  min-width: ${VISUAL_PANE_WIDTH}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${flora.green100};
  border: 1px solid ${flora.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  img {
    display: block;
    max-height: 100%;
    max-width: 200px;
    width: auto;
    height: auto;
    object-fit: contain;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${flora.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

const exploreTabs = ['{More stuff}', 'Trial essentials'];

const TAB_MORE_STUFF = exploreTabs[0];
const TAB_TRIAL_ESSENTIALS = exploreTabs[1];

const exploreRows = [
  {
    id: 'copilot',
    title: 'Keep talking to admin copilot',
    subtitle: 'The more content you add, the more your AI agent can answer.',
  },
  {
    id: 'workflows',
    title: 'Personalize workflows',
    subtitle: 'The more content you add, the more your AI agent can answer.',
  },
  {
    id: 'channels',
    title: 'Explore channels',
    subtitle: 'The more content you add, the more your AI agent can answer.',
  },
  {
    id: 'help-center',
    title: 'Customize your help center',
    subtitle: 'The more content you add, the more your AI agent can answer.',
  },
  {
    id: 'ai-tools',
    title: 'More AI tools',
    subtitle: 'The more content you add, the more your AI agent can answer.',
  },
];

function RetailLabsPostTrialLaunchpad() {
  const [activeTab, setActiveTab] = useState(exploreTabs[0]);

  return (
    <RetailLabsContentArea aria-label="Launchpad">
      <RevealSection $index={0}>
        <RetailLabsLaunchpadPageHeader />
      </RevealSection>

      <PostTrialStack>
        <RevealSection $index={1}>
          <RetailLabsCopilotSection />
        </RevealSection>

        <RevealSection $index={2}>
          <SectionBlock>
            <LG tag="h2" style={{ margin: 0, color: flora.defaultFg }}>
              Team performance
            </LG>
            <EmptyStateCard>
              <EmptyStateIllustration>
                <TeamPerformanceEmptyIllustration aria-hidden="true" />
              </EmptyStateIllustration>
              <EmptyStateText>
                <MD isBold style={{ margin: 0, color: flora.emphasis, fontSize: '18px', lineHeight: '24px' }}>
                  When you start solving tickets, you&rsquo;ll see performance metrics here
                </MD>
                <MD style={{ margin: 0, color: flora.descFg }}>
                  Track first-reply time, resolution speed, and one-touch rates to identify
                  bottlenecks and improve team performance.
                </MD>
              </EmptyStateText>
            </EmptyStateCard>
          </SectionBlock>
        </RevealSection>

        <RevealSection $index={3}>
          <SectionBlock>
            <ExploreHeaderRow>
              <ExploreHeaderLeft>
                <LG tag="h2" style={{ margin: 0, color: flora.defaultFg }}>
                  Keep exploring
                </LG>
                <SM style={{ margin: 0, color: flora.descFg }}>
                  Get the most out of your x-day trial
                </SM>
              </ExploreHeaderLeft>
            </ExploreHeaderRow>

            <TabsRow role="tablist">
              {exploreTabs.map((tab) => (
                <ExploreTab
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  $active={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </ExploreTab>
              ))}
            </TabsRow>

            {activeTab === TAB_TRIAL_ESSENTIALS ? (
              <RetailLabsTrialEssentialsAccordion />
            ) : (
              <GroupedCardShell>
                <ExploreList>
                  {exploreRows.map((row) => (
                    <ExploreRow key={row.id}>
                      <ExploreRowText>
                        <MD style={{ margin: 0, color: flora.defaultFg }}>{row.title}</MD>
                        <ExploreRowSubtitle>{row.subtitle}</ExploreRowSubtitle>
                      </ExploreRowText>
                      <ChevronButton type="button" aria-label={`Expand ${row.title}`}>
                        <ChevronDownIcon aria-hidden="true" />
                      </ChevronButton>
                    </ExploreRow>
                  ))}
                </ExploreList>

                <IllustrationPane aria-hidden="true">
                  <img src={launchpadIllustration} alt="" />
                </IllustrationPane>
              </GroupedCardShell>
            )}
          </SectionBlock>
        </RevealSection>
      </PostTrialStack>
    </RetailLabsContentArea>
  );
}

export function RetailLabsPostTrialLaunchpadScreen() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), POST_TRIAL_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return ready ? <RetailLabsPostTrialLaunchpad /> : <LaunchpadSkeleton />;
}

export default RetailLabsPostTrialLaunchpadScreen;
