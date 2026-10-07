import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import avatarAi from '../../motion-gif-bubbles-knowledge/assets/avatar-ai.svg';
import avatarAgent from '../../motion-gif-bubbles-knowledge/assets/avatar-agent-photo.png';
import avatarCustomer from '../../motion-gif-bubbles-knowledge/assets/avatar-customer-photo.png';
import iconBook from '../../motion-gif-bubbles-knowledge/assets/icon-book.png';
import iconGlobe from '../../motion-gif-bubbles-knowledge/assets/icon-globe.png';
import iconDrive from '../../motion-gif-bubbles-knowledge/assets/icon-drive.png';

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const ROW_EASE = 'cubic-bezier(0.33, 0, 0.2, 1)';
const LINE_LENGTH = 55;

const Stage = styled.div`
  position: relative;
  width: 228px;
  height: 353px;
  flex-shrink: 0;
`;

const Frame = styled.div`
  position: relative;
  width: 228px;
  height: 353px;
`;

const Bubble = styled.div`
  position: absolute;
  top: 0;
  width: 57px;
  height: 57px;
  border-radius: 50%;
  overflow: hidden;
  opacity: ${({ $on }) => ($on ? 1 : 0)};
  transform: translateY(${({ $on }) => ($on ? 0 : -22)}px);
  transition:
    opacity 480ms ${EASE},
    transform 480ms ${EASE};
  flex-shrink: 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Bubble1 = styled(Bubble)`
  left: 37px;
  z-index: 1;
`;

const Bubble2 = styled(Bubble)`
  left: 85px;
  z-index: 2;
`;

const Bubble3 = styled(Bubble)`
  left: 133px;
  z-index: 3;
`;

const Connector = styled.svg`
  position: absolute;
  left: 108px;
  top: 66px;
  width: 3px;
  height: 58px;
  overflow: visible;
  pointer-events: none;

  path {
    fill: none;
    stroke: #a47ebf;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: ${({ $drawn }) => ($drawn ? '6 6' : LINE_LENGTH)};
    stroke-dashoffset: ${({ $on, $drawn }) => ($drawn ? 0 : $on ? 0 : LINE_LENGTH)};
    transition: stroke-dashoffset 900ms ${EASE};
  }
`;

const Card = styled.div`
  position: absolute;
  left: 0;
  top: 124px;
  width: 228px;
  height: 229px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 16px 24px rgba(12, 12, 13, 0.16);
  overflow: hidden;
  opacity: ${({ $on }) => ($on ? 1 : 0)};
  transition: opacity 400ms ${EASE};
`;

const CardHeader = styled.div`
  height: 48px;
  background: #2f3130;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #fff;
`;

const CardDivider = styled.div`
  height: 1px;
  background: #eae9e8;
  margin: 17px 0 0;
`;

const Row = styled.div`
  position: absolute;
  left: 0;
  width: 228px;
  height: 28px;
  opacity: ${({ $on }) => ($on ? 1 : 0)};
  transform: translateX(${({ $on }) => ($on ? 0 : -16)}px);
  transition:
    opacity ${({ $duration }) => $duration}ms ${ROW_EASE},
    transform ${({ $duration }) => $duration}ms ${ROW_EASE};

  img {
    position: absolute;
    left: 26px;
    top: 0;
    width: 20px;
    height: 20px;
    display: block;
  }
`;

const RowBook = styled(Row)`
  top: 67px;
`;

const RowGlobe = styled(Row)`
  top: 124px;
`;

const RowDrive = styled(Row)`
  top: 182px;
`;

const TextBar = styled.span`
  position: absolute;
  left: 65px;
  height: 8px;
  border-radius: 20px;
  background: #eae9e8;

  ${({ $top, $width }) => css`
    top: ${$top}px;
    width: ${$width}px;
  `}
`;

export function KnowledgeSetupVisual({
  revealExtraRows = false,
  itemDuration = 4300,
  firstItemAt = 400,
}) {
  const row1Start = 1200;
  const firstCheckAt = firstItemAt + itemDuration;
  const row1Duration = Math.max(1200, firstCheckAt - row1Start);
  const row2Start = 120;
  const row3Start = 720;
  const row2Duration = Math.max(1200, itemDuration - row2Start);
  const row3Duration = Math.max(1200, itemDuration - row3Start);

  const [bubble1, setBubble1] = useState(false);
  const [bubble2, setBubble2] = useState(false);
  const [bubble3, setBubble3] = useState(false);
  const [lineOn, setLineOn] = useState(false);
  const [lineDrawn, setLineDrawn] = useState(false);
  const [card, setCard] = useState(false);
  const [row1, setRow1] = useState(false);
  const [row2, setRow2] = useState(false);
  const [row3, setRow3] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setBubble1(true);
      setBubble2(true);
      setBubble3(true);
      setLineOn(true);
      setLineDrawn(true);
      setCard(true);
      setRow1(true);
      return undefined;
    }

    const timers = [
      setTimeout(() => setBubble1(true), 80),
      setTimeout(() => setBubble2(true), 320),
      setTimeout(() => setBubble3(true), 560),
      setTimeout(() => setLineOn(true), 720),
      setTimeout(() => setLineDrawn(true), 1500),
      setTimeout(() => setCard(true), 900),
      setTimeout(() => setRow1(true), row1Start),
    ];
    return () => timers.forEach(clearTimeout);
  }, [row1Start]);

  useEffect(() => {
    if (!revealExtraRows) return undefined;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRow2(true);
      setRow3(true);
      return undefined;
    }
    const timers = [
      setTimeout(() => setRow2(true), row2Start),
      setTimeout(() => setRow3(true), row3Start),
    ];
    return () => timers.forEach(clearTimeout);
  }, [revealExtraRows, row2Start, row3Start]);

  return (
    <Stage aria-hidden="true">
      <Frame>
        <Bubble1 $on={bubble1}>
          <img src={avatarAi} alt="" />
        </Bubble1>
        <Bubble2 $on={bubble2}>
          <img src={avatarAgent} alt="" />
        </Bubble2>
        <Bubble3 $on={bubble3}>
          <img src={avatarCustomer} alt="" />
        </Bubble3>

        <Connector $on={lineOn} $drawn={lineDrawn} viewBox="0 0 3 58" aria-hidden="true">
          <path d="M1.5 1.5V56.5" />
        </Connector>

        <Card $on={card}>
          <CardHeader>Knowledge</CardHeader>
          <CardDivider />
          <RowBook $on={row1} $duration={row1Duration}>
            <img src={iconBook} alt="" />
            <TextBar $top={7} $width={89} />
            <TextBar $top={20} $width={62} />
          </RowBook>
          <RowGlobe $on={row2} $duration={row2Duration}>
            <img src={iconGlobe} alt="" />
            <TextBar $top={1} $width={89} />
            <TextBar $top={14} $width={62} />
          </RowGlobe>
          <RowDrive $on={row3} $duration={row3Duration}>
            <img src={iconDrive} alt="" />
            <TextBar $top={1} $width={89} />
            <TextBar $top={14} $width={62} />
          </RowDrive>
        </Card>
      </Frame>
    </Stage>
  );
}
