import { useEffect, useMemo, useRef, useState } from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import {
  Alert,
  Button,
  Field,
  Input,
  Spinner,
  Tag,
} from '@zendesk-ui/react-components';
import ZendeskIcon from '@zendesk-ui/assets/icons/20px/logo-zendesk-fill.svg?react';
import CheckIcon from '@zendesk-ui/assets/icons/20px/circle-check-fill.svg?react';
import ErrorIcon from '@zendesk-ui/assets/icons/20px/circle-exclamation-fill.svg?react';
import ImageIcon from '@zendesk-ui/assets/icons/20px/file-image-stroke.svg?react';
import SparkleIcon from '@zendesk-ui/assets/icons/20px/sparkle-fill.svg?react';
import {
  FAILURE_GROUPS,
  getFailureScenarioFromSearch,
  getFailureScenarios,
} from './failureScenarios';
import { buildDomainProfile, RETAIL_DEMO_URL } from './domainProfile';
import { tone, type } from './flora';

const GlobalStyle = createGlobalStyle`
  html, body, #root {
    width: 100%;
    min-height: 100%;
    height: auto;
    margin: 0;
    background: ${({ theme }) => tone(theme, 'canvas')};
  }

  body {
    overflow: auto;
  }

  * {
    box-sizing: border-box;
  }

  ::selection {
    background: ${({ theme }) => tone(theme, 'setupSoft')};
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const Shell = styled.div`
  min-height: 100dvh;
  display: grid;
  grid-template-columns: 292px minmax(0, 1fr);
  color: ${({ theme }) => tone(theme, 'titleFg')};
  font-family: ${({ theme }) => theme.fonts.system};

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const ScenarioRail = styled.aside`
  position: sticky;
  top: 0;
  height: 100dvh;
  overflow-y: auto;
  padding: 28px 20px;
  background: ${({ theme }) => tone(theme, 'surface')};
  border-inline-end: 1px solid ${({ theme }) => tone(theme, 'borderSubtle')};

  @media (max-width: 860px) {
    position: relative;
    height: auto;
    border-inline-end: 0;
    border-bottom: 1px solid ${({ theme }) => tone(theme, 'borderSubtle')};
  }
`;

const RailHeading = styled.h1`
  margin: 0;
  ${type.lg}
`;

const RailCopy = styled.p`
  margin: 6px 0 24px;
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const Group = styled.section`
  margin-top: 24px;
`;

const GroupTitle = styled.h2`
  margin: 0 0 8px;
  ${type.sm}
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => tone(theme, 'labelFg')};
`;

const ScenarioList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ScenarioButton = styled(Button)`
  && {
    width: 100%;
    justify-content: flex-start;
    min-height: 36px;
    padding: 7px 10px;
    text-align: start;
    color: ${({ theme }) => tone(theme, 'titleFg')};
    background: ${({ theme, $selected }) =>
      $selected ? tone(theme, 'setupSoft') : 'transparent'};
    border-color: transparent;
  }
`;

const Main = styled.main`
  min-width: 0;
  padding: clamp(24px, 4vw, 52px);
`;

const StudyHeader = styled.header`
  width: min(1120px, 100%);
  margin: 0 auto 20px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
`;

const StudyTitle = styled.h2`
  margin: 0;
  ${type.xl}
`;

const StudyDescription = styled.p`
  max-width: 68ch;
  margin: 4px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const Preview = styled.section`
  position: relative;
  width: min(1120px, 100%);
  min-height: min(720px, calc(100dvh - 150px));
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 16px;
  background: ${({ theme }) => tone(theme, 'canvas')};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.08);
`;

const PreviewBar = styled.div`
  height: 8px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => tone(theme, 'matcha')},
    ${({ theme }) => tone(theme, 'successEmphasis')}
  );
`;

const PreviewBody = styled.div`
  min-height: 680px;
  padding: clamp(36px, 7vh, 72px) clamp(28px, 6vw, 80px);
  animation: ${fadeIn} 0.25s ease-out both;
`;

const PreviewFrame = styled.div`
  width: min(940px, 100%);
  margin: 0 auto;
`;

const BrandMark = styled.div`
  width: 52px;
  height: 52px;
  margin-bottom: 28px;
  color: ${({ theme }) => tone(theme, 'titleFg')};

  svg {
    width: 52px;
    height: 52px;
  }
`;

const PageHeading = styled.h3`
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  ${type.display}

  svg {
    width: 20px;
    height: 20px;
    color: ${({ theme }) => tone(theme, 'setup')};
  }
`;

const PageSub = styled.p`
  margin: 4px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const ErrorPanel = styled.div`
  width: min(560px, 100%);
  margin-top: 28px;
`;

const AlertActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
`;

const InlineLink = styled.button`
  appearance: none;
  margin-top: 12px;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${({ theme }) => tone(theme, 'link')};
  ${type.md}
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
`;

const FormPanel = styled.div`
  width: min(480px, 100%);
  margin-top: 28px;
`;

const FormActions = styled.div`
  margin-top: 16px;
`;

const RetryStatus = styled.div`
  min-height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
`;

const RetryTitle = styled.h3`
  margin: 0;
  ${type.lg}
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(240px, 320px);
  gap: clamp(28px, 5vw, 52px);
  align-items: start;
  margin-top: 28px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const ChecklistCard = styled.div`
  padding: 24px 28px;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 16px;
  background: ${({ theme }) => tone(theme, 'surface')};
`;

const Checklist = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const ChecklistRow = styled.li`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  padding: 15px 0;
  border-bottom: 1px solid ${({ theme }) => tone(theme, 'borderSubtle')};
  color: ${({ theme, $failed }) =>
    tone(theme, $failed ? 'titleFg' : 'bodyFg')};

  &:last-child {
    border-bottom: 0;
  }

  svg {
    width: 20px;
    height: 20px;
    color: ${({ theme, $failed }) =>
      $failed ? '#CC3340' : tone(theme, 'success')};
  }
`;

const RowContent = styled.div`
  min-width: 0;
`;

const RowTitle = styled.div`
  ${type.md}
`;

const RowMessage = styled.p`
  margin: 3px 0 0;
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const PreviewAside = styled.aside`
  min-width: 0;
`;

const BusinessIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

const BusinessLogo = styled.div`
  width: 48px;
  height: 48px;
  flex: 0 0 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  background: ${({ $accent }) => $accent};
  color: #fff;
  ${type.lg}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const BusinessName = styled.p`
  margin: 0;
  ${type.lg}
`;

const BusinessHost = styled.p`
  margin: 0;
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const Snapshot = styled.div`
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 12px;
  background: ${({ theme }) => tone(theme, 'recessed')};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
`;

const SnapshotFallback = styled(Snapshot)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px;
  text-align: center;
  color: ${({ theme }) => tone(theme, 'bodyFg')};

  svg {
    width: 28px;
    height: 28px;
  }
`;

const FallbackTitle = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const FallbackCopy = styled.p`
  margin: 0;
  ${type.sm}
`;

const ContextAlert = styled(Alert)`
  margin-top: 20px;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
`;

const IndustryCard = styled.div`
  width: min(620px, 100%);
  margin-top: 28px;
  padding: 28px;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 16px;
  background: ${({ theme }) => tone(theme, 'surface')};
`;

const IndustryTitle = styled.h3`
  margin: 0 0 8px;
  ${type.xl}
`;

function RecoveryAlert({ phase, scenario, onReset }) {
  if (phase === 'error' || phase === 'edit') return null;

  if (phase === 'retrying') {
    return (
      <RetryStatus role="status" aria-live="polite">
        <Spinner size="32px" delayMS={0} />
        <RetryTitle>Trying again</RetryTitle>
        <PageSub>Your previous setup details are saved.</PageSub>
      </RetryStatus>
    );
  }

  const limited = phase === 'limited';
  return (
    <ErrorPanel>
      <Alert type={limited ? 'warning' : 'success'}>
        <Alert.Title>
          {limited ? 'Setup continued with fewer details' : 'Setup recovered'}
        </Alert.Title>
        <Alert.Paragraph>
          {limited
            ? 'Completed items are saved. You can finish the remaining setup from Launchpad.'
            : `${scenario.label} was resolved. The journey can continue.`}
        </Alert.Paragraph>
      </Alert>
      <AlertActions>
        <Button isPrimary>
          {limited ? 'View partial setup' : 'Continue setup'}
        </Button>
        <Button isBasic onClick={onReset}>
          Replay failure
        </Button>
      </AlertActions>
    </ErrorPanel>
  );
}

function EntryState({
  scenario,
  flow,
  phase,
  inputRef,
  onPrimary,
}) {
  const suggested =
    flow === 'retail' ? RETAIL_DEMO_URL : 'swiftfinance.io';
  const [value, setValue] = useState(
    phase === 'edit' ? suggested : 'swift finance',
  );
  const valid = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value.trim());
  const invalid = !valid;

  useEffect(() => {
    if (phase === 'edit') setValue(suggested);
  }, [phase, suggested]);

  return (
    <PreviewFrame>
      <BrandMark>
        <ZendeskIcon aria-label="Zendesk" />
      </BrandMark>
      <PageHeading>
        {invalid ? 'Add your website' : 'Edit website address'}
      </PageHeading>
      <PageSub>
        Zendesk uses your public website to personalize your trial.
      </PageSub>
      <FormPanel>
        <Field>
          <Field.Label>Website address</Field.Label>
          <Input
            ref={inputRef}
            value={value}
            validation={invalid ? 'error' : undefined}
            onChange={(event) => setValue(event.target.value)}
          />
          {invalid ? (
            <Field.Message validation="error">{scenario.body}</Field.Message>
          ) : (
            <Field.Hint>Your address is saved until you continue.</Field.Hint>
          )}
        </Field>
        <FormActions>
          <Button isPrimary disabled={invalid} onClick={onPrimary}>
            Check website
          </Button>
        </FormActions>
      </FormPanel>
    </PreviewFrame>
  );
}

function CheckingState({ scenario, onAction }) {
  return (
    <PreviewFrame>
      <BrandMark>
        <ZendeskIcon aria-label="Zendesk" />
      </BrandMark>
      <PageHeading>Checking your website</PageHeading>
      <PageSub>The website address and details are saved.</PageSub>
      <ErrorPanel>
        <Alert type="error">
          <Alert.Title>{scenario.title}</Alert.Title>
          <Alert.Paragraph>{scenario.body}</Alert.Paragraph>
        </Alert>
        <AlertActions>
          <Button isPrimary onClick={() => onAction(scenario.primaryAction)}>
            {scenario.primaryAction}
          </Button>
          <Button isBasic onClick={() => onAction(scenario.secondaryAction)}>
            {scenario.secondaryAction}
          </Button>
        </AlertActions>
        <InlineLink onClick={() => onAction(scenario.tertiaryAction)}>
          {scenario.tertiaryAction}
        </InlineLink>
      </ErrorPanel>
    </PreviewFrame>
  );
}

function IndustryState({ scenario, onAction }) {
  return (
    <PreviewFrame>
      <BrandMark>
        <ZendeskIcon aria-label="Zendesk" />
      </BrandMark>
      <PageHeading>Confirm your business type</PageHeading>
      <PageSub>forgeathletics.com</PageSub>
      <IndustryCard>
        <IndustryTitle>{scenario.title}</IndustryTitle>
        <PageSub>{scenario.body}</PageSub>
        <ActionRow>
          <Button isPrimary onClick={() => onAction(scenario.primaryAction)}>
            {scenario.primaryAction}
          </Button>
          <Button isBasic onClick={() => onAction(scenario.secondaryAction)}>
            {scenario.secondaryAction}
          </Button>
        </ActionRow>
        <InlineLink onClick={() => onAction(scenario.tertiaryAction)}>
          {scenario.tertiaryAction}
        </InlineLink>
      </IndustryCard>
    </PreviewFrame>
  );
}

function getChecklist(flow) {
  const rows = [
    ['knowledge', 'Added website as a knowledge source'],
    ['agent', 'Built an AI agent that knows your business'],
  ];
  if (flow === 'retail') {
    rows.push(['skills', 'Created retail skills for common requests']);
  }
  rows.push(
    ['views', 'Gave you relevant views and custom fields'],
    ['ticket', 'Created a sample ticket'],
  );
  return rows;
}

function PersonalizationState({ scenario, flow, onAction }) {
  const profile = buildDomainProfile(
    flow === 'retail' ? RETAIL_DEMO_URL : 'swiftfinance.io',
  );
  const failedItems = scenario.failedItems || [];
  const logoMissing = scenario.fallback === 'logo';
  const snapshotMissing = scenario.fallback === 'snapshot';
  const theme = profile.brandTheme || {};

  return (
    <PreviewFrame>
      <BrandMark>
        <ZendeskIcon aria-label="Zendesk" />
      </BrandMark>
      <PageHeading>
        <SparkleIcon aria-hidden="true" />
        Customizing your trial for {profile.brand}
      </PageHeading>
      <PageSub>Completed items stay ready when another item fails.</PageSub>

      <ContextAlert type={failedItems.length ? 'error' : 'warning'}>
        <Alert.Title>{scenario.title}</Alert.Title>
        <Alert.Paragraph>{scenario.body}</Alert.Paragraph>
      </ContextAlert>

      <Columns>
        <ChecklistCard>
          <Checklist>
            {getChecklist(flow).map(([id, title]) => {
              const failed = failedItems.includes(id);
              return (
                <ChecklistRow key={id} $failed={failed}>
                  {failed ? (
                    <ErrorIcon aria-label="Failed" />
                  ) : (
                    <CheckIcon aria-label="Done" />
                  )}
                  <RowContent>
                    <RowTitle>{title}</RowTitle>
                    {failed ? (
                      <RowMessage>
                        This item couldn’t be completed. Retry it without
                        restarting setup.
                      </RowMessage>
                    ) : null}
                  </RowContent>
                </ChecklistRow>
              );
            })}
          </Checklist>
          <ActionRow>
            <Button
              isPrimary
              onClick={() => onAction(scenario.primaryAction)}
            >
              {scenario.primaryAction}
            </Button>
            {scenario.secondaryAction ? (
              <Button
                isBasic
                onClick={() => onAction(scenario.secondaryAction)}
              >
                {scenario.secondaryAction}
              </Button>
            ) : null}
          </ActionRow>
        </ChecklistCard>

        <PreviewAside>
          <BusinessIdentity>
            <BusinessLogo $accent={theme.accent || '#17494D'}>
              {!logoMissing && theme.logo ? (
                <img src={theme.logo} alt="" />
              ) : (
                profile.logoInitial
              )}
            </BusinessLogo>
            <div>
              <BusinessName>{profile.brand}</BusinessName>
              <BusinessHost>
                {scenario.fallback === 'details'
                  ? profile.host
                  : `${profile.host} · ${profile.industry}`}
              </BusinessHost>
            </div>
          </BusinessIdentity>
          {snapshotMissing ? (
            <SnapshotFallback>
              <ImageIcon aria-hidden="true" />
              <FallbackTitle>Website preview unavailable</FallbackTitle>
              <FallbackCopy>Your setup can continue without it.</FallbackCopy>
            </SnapshotFallback>
          ) : (
            <Snapshot>
              {theme.cover ? (
                <img src={theme.cover} alt={`${profile.host} homepage`} />
              ) : null}
            </Snapshot>
          )}
        </PreviewAside>
      </Columns>
    </PreviewFrame>
  );
}

function ServiceState({ scenario, onAction }) {
  return (
    <PreviewFrame>
      <BrandMark>
        <ZendeskIcon aria-label="Zendesk" />
      </BrandMark>
      <PageHeading>{scenario.title}</PageHeading>
      <PageSub>{scenario.body}</PageSub>
      <ErrorPanel>
        <Alert type="error">
          <Alert.Title>Setup service unavailable</Alert.Title>
          <Alert.Paragraph>
            No setup changes were lost. Your website address is saved.
          </Alert.Paragraph>
        </Alert>
        <AlertActions>
          <Button isPrimary onClick={() => onAction(scenario.primaryAction)}>
            {scenario.primaryAction}
          </Button>
          <Button isBasic onClick={() => onAction(scenario.secondaryAction)}>
            {scenario.secondaryAction}
          </Button>
        </AlertActions>
      </ErrorPanel>
    </PreviewFrame>
  );
}

function ErrorState({ scenario, flow, phase, inputRef, onAction }) {
  if (phase !== 'error' && phase !== 'edit') {
    return (
      <PreviewFrame>
        <BrandMark>
          <ZendeskIcon aria-label="Zendesk" />
        </BrandMark>
        <RecoveryAlert
          phase={phase}
          scenario={scenario}
          onReset={() => onAction('Replay failure')}
        />
      </PreviewFrame>
    );
  }

  if (scenario.view === 'entry' || phase === 'edit') {
    return (
      <EntryState
        scenario={scenario}
        flow={flow}
        phase={phase}
        inputRef={inputRef}
        onPrimary={() => onAction('Try again')}
      />
    );
  }
  if (scenario.view === 'checking') {
    return <CheckingState scenario={scenario} onAction={onAction} />;
  }
  if (scenario.view === 'industry') {
    return <IndustryState scenario={scenario} onAction={onAction} />;
  }
  if (scenario.view === 'personalization') {
    return (
      <PersonalizationState
        scenario={scenario}
        flow={flow}
        onAction={onAction}
      />
    );
  }
  return <ServiceState scenario={scenario} onAction={onAction} />;
}

export function FailureGallery({ flow = 'default' }) {
  const scenarios = useMemo(() => getFailureScenarios(flow), [flow]);
  const [scenario, setScenario] = useState(() =>
    getFailureScenarioFromSearch(window.location.search, flow),
  );
  const [phase, setPhase] = useState('error');
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (phase === 'edit') inputRef.current?.focus();
  }, [phase]);

  useEffect(() => {
    const restore = () => {
      setScenario(getFailureScenarioFromSearch(window.location.search, flow));
      setPhase('error');
    };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [flow]);

  const selectScenario = (next) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setScenario(next);
    setPhase('error');
    const url = new URL(window.location.href);
    url.searchParams.set('v12Fail', next.id);
    window.history.replaceState({}, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const handleAction = (label) => {
    if (label === 'Replay failure') {
      setPhase('error');
      return;
    }
    if (label?.startsWith('Edit')) {
      setPhase('edit');
      return;
    }
    if (
      label?.startsWith('Continue') ||
      label?.startsWith('Skip') ||
      label?.startsWith('Set up')
    ) {
      setPhase(label?.startsWith('Set up') ? 'recovered' : 'limited');
      return;
    }
    setPhase('retrying');
    timerRef.current = window.setTimeout(() => {
      setPhase('recovered');
    }, 1100);
  };

  return (
    <>
      <GlobalStyle />
      <Shell>
        <ScenarioRail aria-label="Failure scenarios">
          <RailHeading>
            {flow === 'retail' ? 'Retail failure states' : 'Failure states'}
          </RailHeading>
          <RailCopy>
            Select a scenario, then test its fallback and recovery actions.
          </RailCopy>
          {FAILURE_GROUPS.map((group) => {
            const groupScenarios = scenarios.filter(
              (item) => item.group === group.id,
            );
            if (!groupScenarios.length) return null;
            return (
              <Group key={group.id}>
                <GroupTitle>{group.label}</GroupTitle>
                <ScenarioList>
                  {groupScenarios.map((item) => (
                    <ScenarioButton
                      key={item.id}
                      isBasic
                      $selected={item.id === scenario.id}
                      aria-pressed={item.id === scenario.id}
                      onClick={() => selectScenario(item)}
                    >
                      {item.label}
                    </ScenarioButton>
                  ))}
                </ScenarioList>
              </Group>
            );
          })}
        </ScenarioRail>

        <Main>
          <StudyHeader>
            <div>
              <StudyTitle>{scenario.label}</StudyTitle>
              <StudyDescription>{scenario.description}</StudyDescription>
            </div>
            <Tag hue={scenario.group === 'recover' ? 'red' : 'purple'}>
              <span>
                {FAILURE_GROUPS.find((group) => group.id === scenario.group)
                  ?.label || 'Failure'}
              </span>
            </Tag>
          </StudyHeader>

          <Preview key={scenario.id}>
            <PreviewBar />
            <PreviewBody>
              <ErrorState
                scenario={scenario}
                flow={flow}
                phase={phase}
                inputRef={inputRef}
                onAction={handleAction}
              />
            </PreviewBody>
          </Preview>
        </Main>
      </Shell>
    </>
  );
}

export default FailureGallery;
