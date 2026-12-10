import styled, { createGlobalStyle } from 'styled-components';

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
  max-width: 760px;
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
  margin: 0 0 32px;
  color: #68737d;
  font-size: 16px;
  line-height: 1.5;
`;

const Grid = styled.div`
  display: grid;
  gap: 16px;
`;

const Card = styled.a`
  display: block;
  padding: 20px 22px;
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 1px 2px rgba(10, 13, 14, 0.04);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.15s ease;

  &:hover {
    border-color: #698cd3;
    box-shadow: 0 8px 24px rgba(10, 13, 14, 0.08);
    transform: translateY(-1px);
  }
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
  margin: 0;
  color: #68737d;
  font-size: 14px;
  line-height: 1.45;
`;

const variants = [
  {
    href: './a/',
    badge: 'A',
    title: 'Spotlight remaining four',
    body: 'Only the first card checks done and fades back. The other four stay prominent with Next up / Up next badges.',
  },
  {
    href: './b/',
    badge: 'B',
    title: 'Almost there callout',
    body: 'A remaining-essentials banner sits above the list, progress says 1 of 5 · 4 left, and unfinished rows get Recommended pills.',
  },
  {
    href: './c/',
    badge: 'C',
    title: 'Pulse attention',
    body: 'After the first checkmark lands, soft pulse rings pull the eye to the four unfinished cards.',
  },
];

export default function PickerApp() {
  return (
    <>
      <RootFill />
      <Page>
        <Eyebrow>Launchpad engagement · Figma enhancement</Eyebrow>
        <Title>Highlight the remaining essentials</Title>
        <Lead>
          Copy matches the Figma task cards. Only the first essential is done on load; the other
          four unfinished cards get the engagement treatment.
        </Lead>
        <Grid>
          {variants.map((variant) => (
            <Card key={variant.href} href={variant.href}>
              <CardLabel>
                <Badge>{variant.badge}</Badge>
                <CardTitle>{variant.title}</CardTitle>
              </CardLabel>
              <CardBody>{variant.body}</CardBody>
            </Card>
          ))}
        </Grid>
      </Page>
    </>
  );
}
