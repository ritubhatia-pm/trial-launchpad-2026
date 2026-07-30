import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { LG, MD, SM, XL } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import SparkleFillIcon from '@zendeskgarden/svg-icons/src/16/sparkle-fill.svg?react';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import TeamPerformanceEmptyIllustration from '../assets/team-performance-empty.svg?react';
import { LaunchpadSkeleton } from '../components/LaunchpadMainContent';
import { BUBBLES_KNOWLEDGE_ALT, BUBBLES_KNOWLEDGE_SRC } from '../components/FeatureVisualSlot';
import { V4TrialEssentialsAccordion } from './V4Launchpad';

const palette = PALETTE;

const flora = {
  defaultFg: '#2f3941',
  descFg: '#68737d',
  eyebrowFg: '#646864',
  cardBorder: '#dcdcda',
  linkFg: '#406cc4',
  emphasis: '#2f3130',
  green100: '#eff9e6',
  placeholderFg: '#eae9e8',
};

const POST_TRIAL_HOLD_MS = 1800;
const SECTION_STAGGER_MS = 110;
const SECTION_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
const GROUPED_CARD_GAP = 40;
const VISUAL_SHARE = 36;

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

const ContentArea = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${palette.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const PostTrialStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CopilotHeading = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

const CopilotSparkle = styled(SparkleFillIcon)`
  width: 20px;
  height: 20px;
  color: #8158b3;
  flex-shrink: 0;
`;

const QuickPromptRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const QuickPromptChip = styled.button`
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${flora.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.14);
  }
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

const GroupedCardRow = styled.div`
  display: flex;
  align-items: stretch;
  gap: ${GROUPED_CARD_GAP}px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 24px;
  }
`;

const ExploreList = styled.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  background: ${palette.white};
  overflow: hidden;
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
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${flora.emphasis};
  cursor: pointer;
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }
`;

const IllustrationPane = styled.div`
  flex: 0 0 calc((100% - ${GROUPED_CARD_GAP}px) * ${VISUAL_SHARE / 100});
  width: calc((100% - ${GROUPED_CARD_GAP}px) * ${VISUAL_SHARE / 100});
  min-width: 0;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${flora.green100};
  border: 1px solid #e8eaec;
  border-radius: 16px;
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
    min-height: 280px;
  }
`;

const copilotPrompts = [
  'What can admin copilot do?',
  'Help me get started',
  'Show me examples',
];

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

function V4PostTrialLaunchpad() {
  const [activeTab, setActiveTab] = useState(exploreTabs[0]);

  return (
    <ContentArea aria-label="Launchpad">
      <RevealSection $index={0}>
        <PageHeader>
          <SM style={{ margin: 0, color: flora.eyebrowFg }}>Launchpad</SM>
          <XL tag="h1" style={{ margin: 0, fontSize: '26px', lineHeight: '32px', color: flora.defaultFg }}>
            Unlock the full potential of Zendesk
          </XL>
        </PageHeader>
      </RevealSection>

      <PostTrialStack>
        <RevealSection $index={1}>
          <CopilotHeading>
            <LG style={{ margin: 0, color: flora.defaultFg }}>
              Get help from admin copilot
            </LG>
            <CopilotSparkle aria-hidden="true" />
          </CopilotHeading>
          <QuickPromptRow>
            {copilotPrompts.map((prompt) => (
              <QuickPromptChip type="button" key={prompt}>
                {prompt}
              </QuickPromptChip>
            ))}
          </QuickPromptRow>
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
              <V4TrialEssentialsAccordion />
            ) : (
              <GroupedCardRow>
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

                <IllustrationPane>
                  <img src={BUBBLES_KNOWLEDGE_SRC} alt={BUBBLES_KNOWLEDGE_ALT} />
                </IllustrationPane>
              </GroupedCardRow>
            )}
          </SectionBlock>
        </RevealSection>
      </PostTrialStack>
    </ContentArea>
  );
}

export function V4PostTrialLaunchpadScreen() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), POST_TRIAL_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return ready ? <V4PostTrialLaunchpad /> : <LaunchpadSkeleton />;
}
