import styled, { createGlobalStyle } from 'styled-components';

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
  max-width: 780px;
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

const Flow = styled.ol`
  margin: 0 0 32px;
  padding: 16px 16px 16px 36px;
  border-radius: 12px;
  border: 1px solid #dcdcda;
  background: #fff;
  color: #2f3941;
  font-size: 14px;
  line-height: 1.55;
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
    title: 'Spotlight strong',
    body: 'Thick blue outline, inset bar, lift shadow, and heavily dimmed completed row. First unfinished card opens as Next up.',
  },
  {
    href: './b/',
    badge: 'B',
    title: 'Callout strong',
    body: 'Teal “almost there” banner plus Do this next badges, filled teal wash, and a hard outline on every unfinished essential.',
  },
  {
    href: './c/',
    badge: 'C',
    title: 'Pulse strong',
    body: 'Continuous pulse ring, Needs you badges, and stronger blue fill so unfinished cards keep pulling attention.',
  },
];

export default function PickerApp() {
  return (
    <>
      <RootFill />
      <Page>
        <Eyebrow>V13 · Sample-ticket journey</Eyebrow>
        <Title>Stronger launchpad emphasis after a full trial setup</Title>
        <Lead>
          Each variant runs the full flow, then lands on the Figma essentials list with only the
          first card done and stronger highlighting on the rest.
        </Lead>
        <Flow>
          <li>Welcome to your trial</li>
          <li>Enter website → customize your trial</li>
          <li>Review CTA becomes <strong>Try your sample ticket</strong></li>
          <li>Sample ticket modal opens (agent chat no longer auto-opens)</li>
          <li>Launchpad: 1 of 5 done · remaining cards get a stronger highlight treatment</li>
        </Flow>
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
