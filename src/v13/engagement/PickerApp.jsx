import styled, { createGlobalStyle } from 'styled-components';
import { ENGAGEMENT_VARIANTS } from './variants';
import { OptionThumb } from './OptionThumb';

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
          A few ways to draw attention to unfinished essentials after the sample ticket.
        </Lead>
        <List>
          {ENGAGEMENT_VARIANTS.map((variant) => (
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
      </Page>
    </>
  );
}
