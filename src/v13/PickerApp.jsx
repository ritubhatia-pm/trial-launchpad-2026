import styled, { createGlobalStyle } from 'styled-components';

/* Undo index.css body { height:100vh; overflow:hidden } so this picker can scroll. */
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

const CardGrid = styled.div`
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

export default function PickerApp() {
  return (
    <>
      <RootFill />
      <Page>
        <Eyebrow>V13 · Sample-ticket journey</Eyebrow>
        <Title>Pulse highlights after sample ticket</Title>
        <Lead>
          Full trial setup → sample ticket modal → launchpad with the original pulse treatment on
          unfinished essentials (not the stronger variants).
        </Lead>
        <Flow>
          <li>Welcome to your trial</li>
          <li>Enter website → customize your trial</li>
          <li>
            Use <strong>Skip to personalization complete</strong> anytime to jump to the ready screen
          </li>
          <li>
            Review CTA: <strong>Try your sample ticket</strong>
          </li>
          <li>Sample ticket modal → launchpad with pulse on remaining cards</li>
        </Flow>
        <CardGrid>
          <Card href="./engagement/">
            <CardLabel>
              <Badge>Fork</Badge>
              <CardTitle>Engagement explorations</CardTitle>
            </CardLabel>
            <CardBody>
              Design variants for unfinished essentials (A1, B2, …). View Launchpad or run each full
              flow.
            </CardBody>
          </Card>
          <Card href="./c/">
            <CardLabel>
              <Badge>Pulse</Badge>
              <CardTitle>Open V13 pulse journey</CardTitle>
            </CardLabel>
            <CardBody>
              Soft pulse rings on unfinished essentials after the sample ticket modal is dismissed.
            </CardBody>
          </Card>
        </CardGrid>
      </Page>
    </>
  );
}
