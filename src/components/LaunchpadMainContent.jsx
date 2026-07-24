import { useState } from 'react';
import styled from 'styled-components';
import { Anchor } from '@zendeskgarden/react-buttons';
import { Tag } from '@zendeskgarden/react-tags';
import { LG, MD, SM, XL } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import ChevronUpIcon from '@zendeskgarden/svg-icons/src/16/chevron-up-stroke.svg?react';
import GlobeIcon from '@zendeskgarden/svg-icons/src/16/globe-stroke.svg?react';
import FileDocumentIcon from '@zendeskgarden/svg-icons/src/16/file-document-stroke.svg?react';

const palette = PALETTE;

// Flora design tokens (from Figma)
const flora = {
  titleFg: '#646864', // fg/🌸 subtle
  descFg: '#68737d', // fg/subtle
  subtleFg: '#5c6970', // fg/🟢 subtle (source subtitles)
  cardBorder: '#eae9e8', // border/🌸 subtle
  panelBorder: '#dcdcda', // border/🟢 default
  iconBg: '#f7f7f7', // bg/🌸 subtle
  linkFg: '#406cc4', // fg/🌸 primary
  royalBg: '#f4f5fc', // royal/100 (right panel)
  rightBorder: '#e9ebed', // border/subtle
  lemonBg: '#ffea97', // tag/bg lemon
  lemonFg: '#3f2e00', // tag/fg lemon
  emphasis: '#2f3130', // button emphasis
  previewFill: 'rgba(76, 103, 211, 0.5)',
};

const ContentArea = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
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

const PageHeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;

  @media (min-width: 769px) {
    min-width: 360px;
  }
`;

const ProgressSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`;

const ProgressTrack = styled.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 8px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  width: 33.33%;
  background: #4b7d04;
  border-radius: 8px;
`;

const CardsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const CardShell = styled.div`
  border: 1px solid ${({ $borderColor }) => $borderColor || flora.cardBorder};
  border-radius: 16px;
  background: ${({ $background }) => $background};
  overflow: hidden;
  box-shadow: ${({ $elevated }) =>
    $elevated ? '0 16px 12px rgba(10, 13, 14, 0.16)' : '0 1px 3px rgba(10, 13, 14, 0.08)'};
`;

const CardHeader = styled.button`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  padding: 20px 28px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;

  @media (max-width: 480px) {
    padding: 16px 20px;
  }
`;

const CardHeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const CardTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ChevronWrap = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${palette.grey[600]};
  flex-shrink: 0;
  margin-top: 2px;
`;

const DoneTag = styled(Tag)`
  && {
    background-color: #2f3130;
    color: ${palette.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;

const NextTag = styled(Tag)`
  && {
    background-color: #8d59b1;
    color: ${palette.white};
    border: none;
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;

const NotStartedTag = styled(Tag)`
  && {
    align-self: flex-start;
    width: fit-content;
    border-radius: 99px;
  }
`;

const NeedsReviewTag = styled(Tag)`
  && {
    background-color: ${flora.lemonBg};
    color: ${flora.lemonFg};
    border: none;
    align-self: center;
    width: fit-content;
    border-radius: 99px;
    font-size: 10px;
    min-height: 16px;
    padding: 0 6px;
  }
`;

const SourceLink = styled(Anchor)`
  && {
    color: ${flora.linkFg};
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    text-decoration: none;
    flex-shrink: 0;

    &:hover {
      color: #2f4f8f;
      text-decoration: underline;
    }
  }
`;

const PillButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;
`;

const PrimaryButton = styled(PillButton)`
  background-color: ${flora.emphasis};
  color: ${palette.white};

  &:hover {
    background-color: #1f2120;
  }
`;

const BasicButton = styled(PillButton)`
  background-color: transparent;
  color: ${flora.emphasis};

  &:hover {
    background-color: rgba(47, 49, 48, 0.08);
  }
`;

const ExpandedCardBody = styled.div`
  display: flex;
  border-top: 1px solid ${flora.cardBorder};

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const ExpandedLeft = styled.div`
  flex: 1;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const ExpandedRight = styled.div`
  width: 472px;
  flex-shrink: 0;
  background: ${flora.royalBg};
  border-left: 1px solid ${flora.rightBorder};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 39px 74px;

  @media (max-width: 1024px) {
    width: 100%;
    border-left: none;
    border-top: 1px solid ${flora.rightBorder};
    padding: 32px 24px;
  }

  @media (max-width: 480px) {
    padding: 24px 16px;
  }
`;

const PreviewPlaceholder = styled.div`
  width: 100%;
  height: 254px;
  border-radius: 16px;
  background: ${flora.previewFill};
`;

const KnowledgePanel = styled.div`
  border: 1px solid ${flora.panelBorder};
  border-radius: 16px;
  padding: 17px;
  background: ${palette.white};
`;

const SourceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
`;

const SourceIconBox = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${flora.iconBg};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${palette.grey[700]};
`;

const SourceDetails = styled.div`
  flex: 1;
  min-width: 0;
`;

const SourceTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${flora.cardBorder};
  margin: 12px 0;
  width: 100%;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;

    button {
      width: auto;
    }
  }
`;

const knowledgeSources = [
  {
    id: 'crawler-1',
    title: 'AI agent crawler',
    subtitle: 'Crawler · 3 pages',
    action: 'Review',
    icon: GlobeIcon,
    tag: { label: 'Needs review', hue: 'yellow' },
  },
  {
    id: 'help-center',
    title: "Joe's Coffee Help Center",
    subtitle: '8 published',
    action: 'Edit',
    icon: FileDocumentIcon,
  },
  {
    id: 'crawler-2',
    title: 'Crawler 2',
    subtitle: 'Crawler · 1 pages',
    action: 'Review',
    icon: GlobeIcon,
  },
];

const upcomingSteps = [
  {
    id: 'watch-ai',
    title: 'Watch your AI agent solve questions',
    description: 'Your content powers answers across AI, agents, and self-service.',
  },
  {
    id: 'help-team',
    title: 'Let AI help your team',
    description: 'Copilot helps admins with setup and assists agents on tickets.',
  },
  {
    id: 'test-ai',
    title: 'Test your AI agent',
    description: 'Try it with a real request, then invite your team to jump in.',
  },
];

function StatusTag({ status }) {
  if (status === 'done') {
    return <DoneTag size="small">Done</DoneTag>;
  }
  if (status === 'next') {
    return <NextTag size="small">Next</NextTag>;
  }
  return (
    <NotStartedTag hue="grey" size="small">
      Not started
    </NotStartedTag>
  );
}

function CollapsedCard({ status, title, description, expanded, onToggle }) {
  const isDone = status === 'done';

  return (
    <CardShell
      $borderColor={isDone ? '#c6e8a1' : flora.cardBorder}
      $background={
        isDone
          ? 'linear-gradient(167deg, rgba(240, 243, 227, 0.2) 32.645%, rgba(230, 250, 171, 0.2) 92.027%), #fff'
          : palette.white
      }
    >
      <CardHeader type="button" onClick={onToggle} aria-expanded={expanded}>
        <CardHeaderContent>
          <StatusTag status={status} />
          <CardTitleGroup>
            <LG tag="h2" style={{ margin: 0, color: flora.titleFg }}>
              {title}
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>{description}</SM>
          </CardTitleGroup>
        </CardHeaderContent>
        <ChevronWrap>{expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}</ChevronWrap>
      </CardHeader>
    </CardShell>
  );
}

function KnowledgeExpandedCard({ expanded, onToggle }) {
  return (
    <CardShell $background={palette.white} $elevated>
      <CardHeader type="button" onClick={onToggle} aria-expanded={expanded}>
        <CardHeaderContent>
          <StatusTag status="next" />
          <CardTitleGroup>
            <LG tag="h2" style={{ margin: 0, color: flora.titleFg }}>
              Keep answers consistent
            </LG>
            <SM style={{ margin: 0, color: flora.descFg }}>
              Build your knowledge base so AI, your team, and customers all pull from one source.
            </SM>
          </CardTitleGroup>
        </CardHeaderContent>
        <ChevronWrap>{expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}</ChevronWrap>
      </CardHeader>

      {expanded && (
        <ExpandedCardBody>
          <ExpandedLeft>
            <MD isBold style={{ margin: 0, color: palette.grey[900] }}>
              Your knowledge
            </MD>

            <KnowledgePanel>
              {knowledgeSources.map((source, index) => {
                const Icon = source.icon;
                return (
                  <div key={source.id}>
                    {index > 0 && <Divider />}
                    <SourceRow>
                      <SourceIconBox>
                        <Icon />
                      </SourceIconBox>
                      <SourceDetails>
                        <SourceTitleRow>
                          <MD style={{ margin: 0, color: palette.grey[900] }}>{source.title}</MD>
                          {source.tag && (
                            <NeedsReviewTag size="small">{source.tag.label}</NeedsReviewTag>
                          )}
                        </SourceTitleRow>
                        <SM style={{ margin: 0, color: flora.subtleFg }}>
                          {source.subtitle}
                        </SM>
                      </SourceDetails>
                      <SourceLink href="#" onClick={(e) => e.preventDefault()}>
                        {source.action}
                      </SourceLink>
                    </SourceRow>
                  </div>
                );
              })}
              <Divider />
              <SourceLink href="#" onClick={(e) => e.preventDefault()}>
                + 3 more in Knowledge admin
              </SourceLink>
            </KnowledgePanel>

            <ActionRow>
              <PrimaryButton type="button">Add knowledge</PrimaryButton>
              <BasicButton type="button">Mark as done</BasicButton>
            </ActionRow>
          </ExpandedLeft>

          <ExpandedRight>
            <PreviewPlaceholder aria-label="Knowledge preview placeholder" />
          </ExpandedRight>
        </ExpandedCardBody>
      )}
    </CardShell>
  );
}

export function LaunchpadMainContent() {
  const [expandedId, setExpandedId] = useState('knowledge');

  const toggle = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <ContentArea>
      <PageHeaderRow>
        <HeaderLeft>
          <SM style={{ margin: 0, color: palette.grey[600] }}>Launchpad</SM>
          <XL tag="h1" style={{ margin: 0, fontSize: '26px', lineHeight: '32px' }}>
            A few more steps to faster resolutions
          </XL>
          <MD style={{ margin: 0 }}>See what your Zendesk trial can do.</MD>
        </HeaderLeft>

        <ProgressSection>
          <MD isBold style={{ margin: 0, color: palette.grey[800] }}>
            2 of 6 completed
          </MD>
          <ProgressTrack>
            <ProgressFill />
          </ProgressTrack>
        </ProgressSection>
      </PageHeaderRow>

      <CardsStack>
        <CollapsedCard
          status="done"
          title="Let AI take the easy ones"
          description="Ask your AI agent a few questions and see how it handles them."
          expanded={expandedId === 'done'}
          onToggle={() => toggle('done')}
        />

        <KnowledgeExpandedCard
          expanded={expandedId === 'knowledge'}
          onToggle={() => toggle('knowledge')}
        />

        {upcomingSteps.map((step) => (
          <CollapsedCard
            key={step.id}
            status="not-started"
            title={step.title}
            description={step.description}
            expanded={expandedId === step.id}
            onToggle={() => toggle(step.id)}
          />
        ))}
      </CardsStack>
    </ContentArea>
  );
}

export default LaunchpadMainContent;
