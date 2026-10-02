import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';
import CheckSmIcon from '@zendeskgarden/svg-icons/src/16/check-sm-stroke.svg?react';
import CircleIcon from '@zendeskgarden/svg-icons/src/16/circle-stroke.svg?react';
import illustration from '../assets/retail-done-illustration.png';

const DONE_ITEMS = [
  'Set up support channels',
  'Added automated refund workflows',
  'Added order management and tracking',
  'Added returns and exchanges workflows',
];

const OPEN_ITEMS = ['Expand knowledge base', 'Add more automated retail workflows'];

const overlayFadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const dialogPopIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${overlayFadeIn} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dialog = styled.div`
  display: flex;
  flex-direction: column;
  width: 1020px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: #fff;
  border: 1px solid #dcdcda;
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${dialogPopIn} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Green = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 448px;
  background: #eff9e6;
  overflow: hidden;
`;

const Copy = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;
  flex-shrink: 0;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: #2f3941;
`;

const Subtext = styled.p`
  margin: 0 0 32px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: ${({ $done }) => ($done ? 600 : 400)};
  color: #2f3941;
`;

const DoneMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #038153;
  color: #fff;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const OpenMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: #87929d;

  svg {
    width: 20px;
    height: 20px;
  }
`;

const Art = styled.img`
  position: absolute;
  top: 52px;
  left: 400px;
  width: 590px;
  height: auto;
  pointer-events: none;
  user-select: none;

  @media (max-width: 900px) {
    display: none;
  }
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 48px 24px 40px;
  background: #fff;
`;

const FooterCopy = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  max-width: 562px;
  margin-right: auto;
`;

const FooterTitle = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: #2f3941;
`;

const FooterBody = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`;

const OutlineButton = styled.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: #fff;
  color: #2f3130;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;

const PrimaryButton = styled.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: #2f3130;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: #1f2120;
  }
`;

export function RetailDoneModal({ onSeePlans, onKeepExploring, onClose }) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onCloseRef.current?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return createPortal(
    <Overlay onMouseDown={onClose}>
      <Dialog
        role="dialog"
        aria-labelledby="retail-done-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <Green>
          <Copy>
            <Title id="retail-done-title">Look at that, you built an AI agent</Title>
            <Subtext>
              See how quick that was? You can always change things in the Admin Center later on.
            </Subtext>
            <List>
              {DONE_ITEMS.map((item) => (
                <Item key={item} $done>
                  <DoneMark aria-hidden="true">
                    <CheckSmIcon />
                  </DoneMark>
                  {item}
                </Item>
              ))}
              {OPEN_ITEMS.map((item) => (
                <Item key={item}>
                  <OpenMark aria-hidden="true">
                    <CircleIcon />
                  </OpenMark>
                  {item}
                </Item>
              ))}
            </List>
          </Copy>
          <Art src={illustration} alt="" />
        </Green>
        <Footer>
          <FooterCopy>
            <FooterTitle>Great progress, there’s more to see ahead</FooterTitle>
            <FooterBody>
              Everything you’ve done is safely saved. You can go forth and explore Zendesk and when
              you’re ready to improve your AI agent, jumping back in will be smooth and easy.
            </FooterBody>
          </FooterCopy>
          <OutlineButton type="button" onClick={onSeePlans}>
            See plan options
          </OutlineButton>
          <PrimaryButton type="button" onClick={onKeepExploring}>
            Keep exploring Zendesk
          </PrimaryButton>
        </Footer>
      </Dialog>
    </Overlay>,
    document.body,
  );
}

export default RetailDoneModal;
