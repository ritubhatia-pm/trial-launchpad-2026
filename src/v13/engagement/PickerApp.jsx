import { useMemo, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ENGAGEMENT_VARIANTS } from './variants';

const RootFill = createGlobalStyle`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: 100%;
    background: #f8f9f9;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
`;

const Page = styled.main`
  max-width: 820px;
  margin: 0 auto;
  padding: 48px 24px 64px;
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  color: #646864;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const Title = styled.h1`
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.25;
  color: #2f3941;
`;

const Lead = styled.p`
  margin: 0 0 28px;
  color: #68737d;
  font-size: 16px;
  line-height: 1.5;
`;

const Note = styled.p`
  margin: 0 0 24px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #e3e6e8;
  background: #fff;
  color: #68737d;
  font-size: 13px;
  line-height: 1.45;
`;

const GlobalToggle = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #d8dcde;
  background: #fff;
  color: #2f3941;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;

  input {
    margin: 0;
    accent-color: #0b7375;
  }
`;

const Grid = styled.div`
  display: grid;
  gap: 16px;
`;

const Card = styled.article`
  padding: 20px 22px;
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  box-shadow: 0 1px 2px rgba(10, 13, 14, 0.04);
`;

const CardLabel = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 8px;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 99px;
  background: #ecf9f9;
  color: #0b7375;
  font-size: 12px;
  font-weight: 600;
`;

const CardTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  color: #2f3941;
`;

const CardBody = styled.p`
  margin: 0 0 14px;
  color: #68737d;
  font-size: 14px;
  line-height: 1.45;
`;

const ChangeList = styled.ul`
  margin: 0 0 16px;
  padding: 12px 12px 12px 28px;
  border-radius: 10px;
  background: #f8f9f9;
  border: 1px solid #e8ebed;
  color: #2f3941;
  font-size: 13px;
  line-height: 1.45;
`;

const ChangeItem = styled.li`
  margin: 0 0 6px;

  &:last-child {
    margin-bottom: 0;
  }

  strong {
    color: #0b7375;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  ${({ $primary }) =>
    $primary
      ? `
    background: #2f3941;
    color: #fff;
    border: 1px solid #2f3941;

    &:hover {
      background: #1f272d;
      border-color: #1f272d;
    }
  `
      : `
    background: #fff;
    color: #2f3941;
    border: 1px solid #d8dcde;

    &:hover {
      border-color: #698cd3;
      color: #3355a0;
    }
  `}
`;

function withChangesParam(href, highlightChanges) {
  if (!highlightChanges) return href;
  const joiner = href.includes('?') ? '&' : '?';
  return `${href}${joiner}changes=1`;
}

export default function PickerApp() {
  const [highlightChanges, setHighlightChanges] = useState(false);
  const variants = useMemo(() => ENGAGEMENT_VARIANTS, []);

  return (
    <>
      <RootFill />
      <Page>
        <Eyebrow>V13 fork · Engagement explorations</Eyebrow>
        <Title>Improve Launchpad engagement</Title>
        <Lead>
          Design explorations for how unfinished essentials get attention after the sample ticket.
          Open Launchpad to review the treatment, or run the full journey when you want the end-to-end
          experience.
        </Lead>
        <Note>
          More variants (B2, C3, …) will land here as each exploration is directed — this hub starts
          with A1 only.
        </Note>
        <GlobalToggle>
          <input
            type="checkbox"
            checked={highlightChanges}
            onChange={(event) => setHighlightChanges(event.target.checked)}
          />
          Open explorations with changes highlighted
        </GlobalToggle>
        <Grid>
          {variants.map((variant) => (
            <Card key={variant.id}>
              <CardLabel>
                <Badge>{variant.badge}</Badge>
                <CardTitle>{variant.title}</CardTitle>
              </CardLabel>
              <CardBody>{variant.body}</CardBody>
              {variant.changes?.length ? (
                <ChangeList aria-label={`${variant.badge} changes`}>
                  {variant.changes.map((change) => (
                    <ChangeItem key={change.id}>
                      <strong>{change.title}</strong>
                      {' — '}
                      {change.detail}
                    </ChangeItem>
                  ))}
                </ChangeList>
              ) : null}
              <Actions>
                <ActionLink href={withChangesParam(variant.launchpadHref, highlightChanges)} $primary>
                  View Launchpad
                </ActionLink>
                <ActionLink href={withChangesParam(variant.flowHref, highlightChanges)}>
                  Full flow
                </ActionLink>
              </Actions>
            </Card>
          ))}
        </Grid>
      </Page>
    </>
  );
}
