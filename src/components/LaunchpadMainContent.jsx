import { useState } from 'react';
import styled from 'styled-components';
import { Button } from '@zendeskgarden/react-buttons';
import { Tag } from '@zendeskgarden/react-tags';
import { Anchor } from '@zendeskgarden/react-buttons';
import { LG, MD, SM, XL } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import ChevronUpIcon from '@zendeskgarden/svg-icons/src/16/chevron-up-stroke.svg?react';
import GlobeIcon from '@zendeskgarden/svg-icons/src/16/globe-stroke.svg?react';
import FileDocumentIcon from '@zendeskgarden/svg-icons/src/16/file-document-stroke.svg?react';

const palette = PALETTE;

const ContentArea = styled.div`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  overflow: auto;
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
  border: 1.5px solid ${({ $borderColor }) => $borderColor};
  border-radius: 16px;
  background: ${({ $background }) => $background};
  overflow: hidden;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
  }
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
  gap: 8px;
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
  }
`;

const NextTag = styled(Tag)`
  && {
    background-color: #8d59b1;
    color: ${palette.white};
    border: none;
  }
`;

const ExpandedCardBody = styled.div`
  display: flex;
  border-top: 1px solid ${palette.grey[200]};
  box-shadow: 0 16px 12px rgba(10, 13, 14, 0.16);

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
  background: #f4f5fc;
  border-left: 1px solid ${palette.grey[200]};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 39px 74px;

  @media (max-width: 1024px) {
    width: 100%;
    border-left: none;
    border-top: 1px solid ${palette.grey[200]};
    padding: 32px 24px;
  }

  @media (max-width: 480px) {
    padding: 24px 16px;
  }
`;

const PreviewPlaceholder = styled.div`
  width: 100%;
  height: 254px;
  border-radius: 12px;
  background: rgba(76, 103, 211, 0.5);
`;

const KnowledgePanel = styled.div`
  border: 1px solid ${palette.grey[300]};
  border-radius: 12px;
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
  background: ${palette.grey[100]};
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
  border-top: 1px solid ${palette.grey[200]};
  margin: 12px 0;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;

    button {
      width: 100%;
    }
  }
`;

const CollapseToggle = styled.div`
  position: absolute;
  top: -13px;
  right: 0;
  width: 24px;
  height: 24px;
  border-radius: 12px;
  border: 2px solid ${palette.grey[300]};
  background: ${palette.grey[100]};
`;

const ExpandedHeaderWrap = styled.div`
  position: relative;
  width: 100%;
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
    <Tag hue="grey" size="small">
      Not started
    </Tag>
  );
}

function CollapsedCard({ status, title, description, expanded, onToggle }) {
  const isDone = status === 'done';

  return (
    <CardShell
      $borderColor={isDone ? '#c6e8a1' : palette.grey[200]}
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
            <LG
              tag="h2"
              style={{
                margin: 0,
                color: status === 'not-started' ? palette.grey[600] : palette.grey[800],
              }}
            >
              {title}
            </LG>
            <SM style={{ margin: 0, color: palette.grey[600] }}>{description}</SM>
          </CardTitleGroup>
        </CardHeaderContent>
        <ChevronWrap>{expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}</ChevronWrap>
      </CardHeader>
    </CardShell>
  );
}

function KnowledgeExpandedCard({ expanded, onToggle }) {
  return (
    <CardShell $borderColor={palette.grey[200]} $background={palette.white}>
      <CardHeader type="button" onClick={onToggle} aria-expanded={expanded}>
        <CardHeaderContent>
          <ExpandedHeaderWrap>
            <StatusTag status="next" />
            <CollapseToggle aria-hidden="true" />
          </ExpandedHeaderWrap>
          <CardTitleGroup>
            <LG tag="h2" style={{ margin: 0, color: palette.grey[700] }}>
              Keep answers consistent
            </LG>
            <SM style={{ margin: 0, color: palette.grey[600] }}>
              Build your knowledge base so AI, your team, and customers all pull from one source.
            </SM>
          </CardTitleGroup>
        </CardHeaderContent>
        <ChevronWrap>{expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}</ChevronWrap>
      </CardHeader>

      {expanded && (
        <ExpandedCardBody>
          <ExpandedLeft>
            <MD isBold style={{ margin: 0 }}>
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
                          <MD style={{ margin: 0 }}>{source.title}</MD>
                          {source.tag && (
                            <Tag hue={source.tag.hue} size="small">
                              {source.tag.label}
                            </Tag>
                          )}
                        </SourceTitleRow>
                        <SM style={{ margin: 0, color: palette.grey[600] }}>
                          {source.subtitle}
                        </SM>
                      </SourceDetails>
                      <Anchor>{source.action}</Anchor>
                    </SourceRow>
                  </div>
                );
              })}
              <Divider />
              <Anchor>+ 3 more in Knowledge admin</Anchor>
            </KnowledgePanel>

            <ActionRow>
              <Button isPrimary>Add knowledge</Button>
              <Button isBasic>Mark as done</Button>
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
