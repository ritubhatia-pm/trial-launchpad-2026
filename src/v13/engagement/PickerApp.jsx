import styled, { createGlobalStyle } from 'styled-components';
import { CONTENT_BASELINE, ENGAGEMENT_VARIANTS } from './variants';
import { OptionThumb } from './OptionThumb';

/* Hub is a long scrolling page — undo index.css body { height:100vh; overflow:hidden }. */
const RootFill = createGlobalStyle`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    height: auto !important;
    overflow: auto !important;
    overflow-x: hidden !important;
    background: #f8f9f9;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
`;

const Page = styled.main`
  position: relative;
  z-index: 0;
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 24px 72px;
`;

const Title = styled.h1`
  margin: 0 0 8px;
  font-size: 26px;
  line-height: 1.25;
  color: #2f3941;
`;

const Lead = styled.p`
  margin: 0 0 28px;
  color: #68737d;
  font-size: 15px;
  line-height: 1.5;
`;

const Section = styled.section`
  margin-bottom: 36px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 600;
  color: #2f3941;
`;

const SectionLead = styled.p`
  margin: 0 0 14px;
  color: #68737d;
  font-size: 13px;
  line-height: 1.45;
`;

const List = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`;

const Option = styled.div`
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  padding: 14px;
  display: flex;
  flex-direction: column;
`;

const BaselineCard = styled(Option)`
  grid-column: 1 / -1;
  max-width: 420px;
`;

const OptionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  height: 22px;
  padding: 0 10px;
  border-radius: 99px;
  background: #ecf9f9;
  color: #0b7375;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
`;

const OptionTitle = styled.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #2f3941;
  line-height: 1.3;
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  text-align: center;

  ${({ $primary }) =>
    $primary
      ? `
    background: #2f3941;
    color: #fff;
    border: 1px solid #2f3941;
  `
      : `
    background: #fff;
    color: #2f3941;
    border: 1px solid #d8dcde;
  `}
`;

export default function PickerApp() {
  return (
    <>
      <RootFill />
      <Page>
        <Title>Engagement options</Title>
        <Lead>
          Latest Launchpad content, plus a few ways to draw attention to unfinished essentials.
        </Lead>

        <Section>
          <SectionTitle>Content baseline</SectionTitle>
          <SectionLead>
            Same task copy, arrangement, and Edit knowledge — without soft wash, CTA pulse, or
            tooltip.
          </SectionLead>
          <List>
            <BaselineCard>
              <OptionHeader>
                <Badge>{CONTENT_BASELINE.badge}</Badge>
                <OptionTitle>{CONTENT_BASELINE.title}</OptionTitle>
              </OptionHeader>
              <Actions>
                <ActionLink href={CONTENT_BASELINE.launchpadHref} $primary>
                  See launchpad
                </ActionLink>
                <ActionLink href={CONTENT_BASELINE.flowHref}>See full flow</ActionLink>
              </Actions>
            </BaselineCard>
          </List>
        </Section>

        <Section>
          <SectionTitle>A1 · Tip + pulse</SectionTitle>
          <SectionLead>
            Chosen direction: Flora dark titled tip + CTA pulse — pulse after 1s, tip after pulse,
            then both auto-dismiss (~8s) or on outside click / CTA. No soft wash.
          </SectionLead>
          <List>
            {ENGAGEMENT_VARIANTS.filter((variant) => variant.id.startsWith('a1')).map((variant) => (
              <Option key={variant.id}>
                <OptionThumb kind={variant.thumb} />
                <OptionHeader>
                  <Badge>{variant.badge}</Badge>
                  <OptionTitle>{variant.title}</OptionTitle>
                </OptionHeader>
                <Actions>
                  <ActionLink href={variant.launchpadHref} $primary>
                    See only launchpad enhancement
                  </ActionLink>
                  <ActionLink href={variant.flowHref}>See full flow</ActionLink>
                </Actions>
              </Option>
            ))}
          </List>
        </Section>

        <Section>
          <SectionTitle>Other attention treatments</SectionTitle>
          <SectionLead>
            Mask and card-breathe explorations (separate from the tip series).
          </SectionLead>
          <List>
            {ENGAGEMENT_VARIANTS.filter((variant) => !variant.id.startsWith('a1')).map((variant) => (
              <Option key={variant.id}>
                <OptionThumb kind={variant.thumb} />
                <OptionHeader>
                  <Badge>{variant.badge}</Badge>
                  <OptionTitle>{variant.title}</OptionTitle>
                </OptionHeader>
                <Actions>
                  <ActionLink href={variant.launchpadHref} $primary>
                    See only launchpad enhancement
                  </ActionLink>
                  <ActionLink href={variant.flowHref}>See full flow</ActionLink>
                </Actions>
              </Option>
            ))}
          </List>
        </Section>
      </Page>
    </>
  );
}
